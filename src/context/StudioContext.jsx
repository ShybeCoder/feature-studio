/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { apiRequest } from '../lib/api.js'
import { useAuth } from './AuthContext.jsx'

const StudioContext = createContext(null)

export function StudioProvider({ children }) {
  const { user, isAuthenticated } = useAuth()
  const [ideas, setIdeas] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [connectionMessage, setConnectionMessage] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      setIdeas([])
      setTasks([])
      setConnectionMessage('')
      return
    }

    let isMounted = true

    async function loadData() {
      setLoading(true)

      try {
        const [ideasData, tasksData] = await Promise.all([
          apiRequest('/api/ideas'),
          apiRequest('/api/tasks'),
        ])

        if (isMounted) {
          setIdeas(ideasData.ideas)
          setTasks(tasksData.tasks)
          setConnectionMessage('')
        }
      } catch (error) {
        if (isMounted) {
          setConnectionMessage(error.message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [isAuthenticated, user?.id])

  async function createIdea(payload) {
    const data = await apiRequest('/api/ideas', {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    setIdeas((current) => [data.idea, ...current])
    return data.idea
  }

  async function updateIdea(id, payload) {
    const data = await apiRequest(`/api/ideas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })

    setIdeas((current) =>
      current.map((idea) => (idea.id === id ? data.idea : idea)),
    )

    return data.idea
  }

  async function deleteIdea(id) {
    await apiRequest(`/api/ideas/${id}`, { method: 'DELETE' })
    setIdeas((current) => current.filter((idea) => idea.id !== id))
  }

  async function createTask(payload) {
    const data = await apiRequest('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    setTasks((current) => [data.task, ...current])
    return data.task
  }

  async function updateTask(id, payload) {
    const data = await apiRequest(`/api/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })

    setTasks((current) =>
      current.map((task) => (task.id === id ? data.task : task)),
    )

    return data.task
  }

  async function deleteTask(id) {
    await apiRequest(`/api/tasks/${id}`, { method: 'DELETE' })
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  const value = useMemo(
    () => ({
      ideas,
      tasks,
      loading,
      connectionMessage,
      createIdea,
      updateIdea,
      deleteIdea,
      createTask,
      updateTask,
      deleteTask,
    }),
    [connectionMessage, ideas, loading, tasks],
  )

  return (
    <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
  )
}

export function useStudio() {
  const context = useContext(StudioContext)

  if (!context) {
    throw new Error('useStudio must be used within StudioProvider')
  }

  return context
}
