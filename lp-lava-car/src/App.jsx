import "./App.css";

const cards = [
  { title: "Lavagem completa", category: "Lavagem", image: "photo-1607860108855-64acf2078ed9" },
  { title: "Brilho e proteção", category: "Estética automotiva", image: "photo-1607860108855-64acf2078ed9" },
  { title: "Seu carro renovado", category: "Antes e depois", image: "photo-1600705722905-4b9f3b2e4c0d" },
  { title: "Cuidado em cada detalhe", category: "Detalhamento", image: "photo-1613214150384-5eaf5d1f" },
  { title: "Interior impecável", category: "Higienização", image: "photo-1601362840469-51e4d8d58785" },
  { title: "Agende seu horário", category: "Agendamento", image: "photo-1492144534655-ae79c964c9d7" },
];

const imageUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

function App() {
  return (
    <main className="app">
      <header className="topbar">
        <a className="brand" href="#" aria-label="LP Lava Car Express — início">
          <img src="/logo.png" alt="LP Lava Car Express" />
        </a>

        <nav className="nav">
          <a className="active" href="#inicio">Explorar</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
        </nav>

        <button className="book-button">Agendar serviço</button>
      </header>

      <section className="hero" id="inicio">
        <p className="eyebrow">Cuidado automotivo desde 2020</p>
        <h1>Seu carro merece<br /><span>esse cuidado.</span></h1>
        <p className="intro">
          Descubra nossos serviços, veja resultados e encontre o cuidado ideal
          para o seu carro.
        </p>
        <label className="search">
          <span aria-hidden="true">⌕</span>
          <input placeholder="Busque um serviço ou uma inspiração" />
          <button aria-label="Buscar">Buscar</button>
        </label>
      </section>

      <section className="content" id="servicos">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LP Lava Car Express</p>
            <h2>Explore nossos cuidados</h2>
          </div>
          <a href="#servicos">Ver todos <span aria-hidden="true">→</span></a>
        </div>

        <div className="filters" aria-label="Categorias">
          {["Tudo", "Lavagem", "Estética automotiva", "Detalhamento", "Higienização"].map(
            (item, index) => (
              <button className={index === 0 ? "selected" : ""} key={item}>
                {item}
              </button>
            )
          )}
        </div>

        <div className="grid">
          {cards.map((card, index) => (
            <article className="card" key={card.title}>
              <img
                src={imageUrl(card.image)}
                alt={card.title}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src =
                    "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=85";
                }}
              />
              <button className="save-button" aria-label={`Salvar ${card.title}`}>♡</button>
              <div className="card-caption">
                <span>{card.category}</span>
                <h3>{card.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="sobre">
        <img src="/logo.png" alt="LP Lava Car Express" />
        <span>LP Lava Car Express · Desde 2020</span>
        <a href="https://wa.me/" aria-label="Contato pelo WhatsApp">Fale conosco ↗</a>
      </footer>
    </main>
  );
}

export default App;

