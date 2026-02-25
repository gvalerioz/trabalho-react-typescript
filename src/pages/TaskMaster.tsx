import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  title: z.string().min(5, 'O título precisa ter pelo menos 5 caracteres'),
  category: z.enum(['Trabalho', 'Pessoal', 'Urgente']),
})

type FormData = z.infer<typeof schema>

type Task = {
  id: number
  title: string
  category: string
}

function TaskMaster() {
  const saved = localStorage.getItem('tasks')
  const initialTasks = saved ? JSON.parse(saved) : []

  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { category: 'Trabalho' },
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function onSubmit(data: FormData) {
    const newTask: Task = {
      id: Date.now(),
      title: data.title,
      category: data.category,
    }
    setTasks([newTask, ...tasks])
    reset({ category: 'Trabalho' })
  }

  function removeTask(id: number) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const categoryColors: Record<string, string> = {
    Trabalho: "bg-blue-900 text-blue-300",
    Pessoal: "bg-green-900 text-green-300",
    Urgente: "bg-red-900 text-red-300",
  }

  return (
    <div>
      <Link to="/" className="text-gray-500 text-sm hover:text-gray-300 inline-block mb-6">
        ← Voltar
      </Link>

      <h1 className="text-xl font-bold text-white mb-1">TaskMaster</h1>
      <p className="text-gray-500 text-sm mb-6">{tasks.length} tarefas</p>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-4 mb-6">
        <div className="mb-3">
          <input
            {...register('title')}
            placeholder="Título da tarefa (mínimo 5 caracteres)"
            className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gray-500"
          />
          {errors.title && (
            <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        <div className="flex gap-2">
          <select
            {...register('category')}
            className="flex-1 bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-gray-500"
          >
            <option>Trabalho</option>
            <option>Pessoal</option>
            <option>Urgente</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
          >
            Adicionar
          </button>
        </div>
      </form>

      {tasks.length === 0 && (
        <p className="text-gray-600 text-sm text-center py-8">Nenhuma tarefa ainda.</p>
      )}

      {tasks.map(task => (
        <div key={task.id} className="flex items-center justify-between bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 mb-2">
          <div className="flex items-center gap-3">
            <span
              className={`text-xs px-2 py-0.5 rounded ${categoryColors[task.category]}`}
            >
              {task.category}
            </span>
            <span className="text-sm text-gray-300">{task.title}</span>
          </div>
          <button
            onClick={() => removeTask(task.id)}
            className="text-gray-600 hover:text-red-400 text-lg"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default TaskMaster