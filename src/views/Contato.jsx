export function Contato({ vm }) {
  const { nome, setNome, email, setEmail, mensagem, setMensagem, interesse, handleSubmit } = vm
  return (
    <section className="section-white" id="contato">
      <div className="container contact">
        <h2>Contato</h2>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Nome</label>
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" required />
          </div>
          <div className="field">
            <label>E-mail</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" required />
          </div>
          <div className="field">
            <label>Produto de interesse</label>
            <input value={interesse || ''} onChange={() => {}} placeholder="Opcional" readOnly />
          </div>
          <div className="field full">
            <label>Mensagem</label>
            <textarea rows={4} value={mensagem} onChange={(e) => setMensagem(e.target.value)} placeholder="Conte como podemos ajudar" />
          </div>
          <div className="actions">
            <button className="btn btn-primary" type="submit">Enviar por e-mail</button>
            <a className="btn btn-ghost" href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </form>
      </div>
    </section>
  )
}
