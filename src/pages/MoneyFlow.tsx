import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  description: z.string().min(1, 'A descrição é obrigatória'),
  amount: z
    .number({ invalid_type_error: 'Digite um valor' })
    .positive('O valor deve ser maior que zero'),
  type: z.enum(['entrada', 'saida']),
})

type FormData = z.infer<typeof schema>

type Transacao = {
  id: number
  description: string
  amount: number
  type: FormData['type']
}

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function MoneyFlow() {
  const saved = localStorage.getItem('transacoes')
  const initialTransacoes: Transacao[] = saved ? JSON.parse(saved) : []

  const [transacoes, setTransacoes] =
    useState<Transacao[]>(initialTransacoes)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'entrada' },
  })


  useEffect(() => {
    localStorage.setItem('transacoes', JSON.stringify(transacoes))
  }, [transacoes])

  function onSubmit(data: FormData) {
    const valorFinal =
      data.type === 'saida' ? -data.amount : data.amount

    const novaTransacao: Transacao = {
      id: Date.now(),
      description: data.description,
      amount: valorFinal,
      type: data.type,
    }

    setTransacoes([novaTransacao, ...transacoes])
    reset({ type: 'entrada' })
  }

  function removeTransacao(id: number) {
    setTransacoes(transacoes.filter(t => t.id !== id))
  }

  const totalEntradas = transacoes
    .filter(t => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0)

  const totalSaidas = transacoes
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0)

  const saldo = totalEntradas + totalSaidas

  return (
    <div>
      <Link
        to="/"
        className="text-gray-500 text-sm hover:text-gray-300 inline-block mb-6"
      >
        ← Voltar
      </Link>

      <h1 className="text-xl font-bold text-white mb-6">
        MoneyFlow
      </h1>

      <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-3 text-center gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">
              Entradas
            </p>
            <p className="text-green-400 font-semibold text-sm">
              {formatMoney(totalEntradas)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1">
              Saldo Total
            </p>
            <p
              className={`font-bold text-base ${
                saldo >= 0
                  ? 'text-green-400'
                  : 'text-red-400'
              }`}
            >
              {formatMoney(saldo)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1">
              Saidas
            </p>
            <p className="text-red-400 font-semibold text-sm">
              {formatMoney(totalSaidas)}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-4 mb-6"
      >
        <div className="mb-3">
          <input
            {...register('description')}
            placeholder="Descrição"
            className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gray-500"
          />
          {errors.description && (
            <p className="text-red-400 text-xs mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <input
              {...register('amount', {
                valueAsNumber: true,
              })}
              placeholder="Valor"
              type="number"
              step="0.01"
              className="w-full bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-gray-500"
            />
            {errors.amount && (
              <p className="text-red-400 text-xs mt-1">
                {errors.amount.message}
              </p>
            )}
          </div>

          <select
            {...register('type')}
            className="bg-[#111111] border border-gray-700 rounded px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-gray-500"
          >
            <option value="entrada">Entrada</option>
            <option value="saida">Saida</option>
          </select>

          <button
            type="submit"
            className="bg-green-700 hover:bg-green-600 text-white text-sm px-4 py-2 rounded"
          >
            Adicionar
          </button>
        </div>
      </form>

      {transacoes.length === 0 && (
        <p className="text-gray-600 text-sm text-center py-8">
          Nenhuma transacao ainda.
        </p>
      )}

      {transacoes.map(t => (
        <div
          key={t.id}
          className="flex items-center justify-between bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 mb-2"
        >
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-bold ${
                t.amount > 0
                  ? 'text-green-400'
                  : 'text-red-400'
              }`}
            >
              {t.amount > 0 ? '↑' : '↓'}
            </span>

            <span className="text-sm text-gray-300">
              {t.description}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span
              className={`text-sm font-semibold ${
                t.amount > 0
                  ? 'text-green-400'
                  : 'text-red-400'
              }`}
            >
              {t.amount > 0 ? '+' : ''}
              {formatMoney(t.amount)}
            </span>

            <button
              onClick={() => removeTransacao(t.id)}
              className="text-gray-600 hover:text-red-400 text-lg"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MoneyFlow