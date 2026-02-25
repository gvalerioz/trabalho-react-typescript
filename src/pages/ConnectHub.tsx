import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  name:  z.string().min(1, 'Nome é obrigatório'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().regex(/^\d+$/, 'O telefone deve conter apenas números').min(8, 'Telefone muito curto'),
})

type FormData = z.infer<typeof schema>

type Contact = {
  id: number
  name: string
  email: string
  phone: string
}

function ConnectHub() {
  const saved = localStorage.getItem('contacts')
  const initialContacts = saved ? JSON.parse(saved) : []

  const [contacts, setContacts] = useState<Contact[]>(initialContacts)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts))
  }, [contacts])

  function onSubmit(data: FormData) {
    const newContact: Contact = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
    }
    setContacts([newContact, ...contacts])
    reset()
  }

  function removeContact(id: number) {
    setContacts(contacts.filter(contact => contact.id !== id))
  }

  return (
    <div>
      <Link to="/" className="text-gray-500 text-sm hover:text-gray-300 inline-block mb-6">
        ← Voltar
      </Link>

      <h1 className="text-xl font-bold text-white mb-1">ConnectHub</h1>
      <p className="text-gray-500 text-sm mb-6">{contacts.length} contatos</p>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-4 mb-6">

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Nome completo</label>
            <input
              {...register('name')}
              placeholder="João Silva"
              className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gray-500"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">E-mail</label>
            <input
              {...register('email')}
              placeholder="joao@email.com"
              className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gray-500"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="text-xs text-gray-500 block mb-1">Telefone</label>
            <input
              {...register('phone')}
              placeholder="11999887766"
              className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gray-500"
            />
            {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="bg-rose-600 hover:bg-rose-700 text-white text-sm px-4 py-2 rounded"
            >
              Cadastrar
            </button>
          </div>
        </div>

      </form>

      {contacts.length === 0 && (
        <p className="text-gray-600 text-sm text-center py-8">Nenhum contato cadastrado.</p>
      )}

      {contacts.map(contact => (
        <div key={contact.id} className="flex items-center justify-between bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-rose-400 text-sm font-bold">
              {contact.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm text-gray-200">{contact.name}</p>
              <p className="text-xs text-gray-500">{contact.email} · {contact.phone}</p>
            </div>
          </div>
          <button
            onClick={() => removeContact(contact.id)}
            className="text-gray-600 hover:text-red-400 text-lg"
          >
            ×
          </button>
        </div>
      ))}

    </div>
  )
}

export default ConnectHub
