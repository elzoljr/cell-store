import { useState } from 'react'

export function useContact() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [interesse, setInteresse] = useState('')

  const handleSubmit = (e) => {
    e?.preventDefault?.()
    const subject = encodeURIComponent(`Orçamento - ${interesse || 'Catálogo'}`)
    const body = encodeURIComponent(
      `Nome: ${nome}\nEmail: ${email}\nProduto de interesse: ${interesse || '-'}\n\nMensagem:\n${mensagem}`
    )
    window.location.href = `mailto:contato@cellgame.com?subject=${subject}&body=${body}`
  }

  return {
    nome, setNome,
    email, setEmail,
    mensagem, setMensagem,
    interesse, setInteresse,
    handleSubmit,
  }
}

