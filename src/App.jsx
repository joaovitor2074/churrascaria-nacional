import { useEffect, useMemo, useState } from 'react'
import {
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  Flame,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ReceiptText,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import heroImage from './assets/churrasco-hero.png'
import logoImage from './assets/logo-nacional.png'
import './App.css'

const WHATSAPP_NUMBER = '5599999999999'
const CART_KEY = 'churrascaria-nacional-cart'

const store = {
  name: 'Churrascaria Nacional',
  tagline: 'Delivery, mesa e brasa',
  hours: '08:00 - 15:00 | 18:00 - 23:00',
  address: 'Av. Santos Dumont, 6010 - Codo, MA',
}

const categories = [
  { id: 'todos', name: 'Todos', description: 'Menu completo' },
  { id: 'marmitas', name: 'Marmitas', description: 'Rapidas e completas' },
  { id: 'churrasco', name: 'Churrasco', description: 'Na brasa' },
  { id: 'espetinhos', name: 'Espetinhos', description: 'Unidade e combos' },
  { id: 'combos', name: 'Combos', description: 'Familia e promocao' },
  { id: 'bebidas', name: 'Bebidas', description: 'Geladas' },
]

const products = [
  {
    id: 'marmita-mista',
    category: 'marmitas',
    name: 'Marmita Churrasco Mista',
    description: 'Arroz, feijao, macarrao, farofa, vinagrete e carnes na brasa.',
    price: 25,
    badge: 'Mais pedida',
    imagePosition: '70% 64%',
  },
  {
    id: 'marmita-picanha',
    category: 'marmitas',
    name: 'Marmita de Picanha',
    description: 'Picanha fatiada, arroz branco, baiao, farofa e salada da casa.',
    price: 38,
    badge: 'Nobre',
    imagePosition: '78% 58%',
  },
  {
    id: 'prato-executivo',
    category: 'marmitas',
    name: 'Prato Executivo Nacional',
    description: 'Carne assada, dois acompanhamentos, vinagrete e molho especial.',
    price: 29,
    badge: 'Almoco',
    imagePosition: '61% 62%',
  },
  {
    id: 'churrasco-misto',
    category: 'churrasco',
    name: 'Churrasco Misto',
    description: 'Boi, frango, toscana, porco, farofa crocante e vinagrete fresco.',
    price: 49,
    badge: 'Brasa',
    imagePosition: '74% 56%',
  },
  {
    id: 'picanha-fatiada',
    category: 'churrasco',
    name: 'Picanha Fatiada',
    description: 'Picanha selada na brasa, sal grosso, arroz, farofa e vinagrete.',
    price: 64,
    badge: 'Premium',
    imagePosition: '72% 68%',
  },
  {
    id: 'costela-bafo',
    category: 'churrasco',
    name: 'Costela no Bafo',
    description: 'Costela macia, mandioca, arroz de cuxa e molho de alho da casa.',
    price: 57,
    badge: 'Especial',
    imagePosition: '67% 61%',
  },
  {
    id: 'espeto-completo',
    category: 'espetinhos',
    name: 'Espetinho Completo',
    description: 'Espeto, arroz, feijao tropeiro, farofa, vinagrete e salada.',
    price: 19,
    badge: 'Completo',
    imagePosition: '84% 54%',
  },
  {
    id: 'espeto-duplo',
    category: 'espetinhos',
    name: 'Combo 2 Espetos',
    description: 'Dois espetos a escolha com farofa, vinagrete e molho especial.',
    price: 28,
    badge: 'Combo',
    imagePosition: '88% 55%',
  },
  {
    id: 'combo-familia',
    category: 'combos',
    name: 'Combo Familia Nacional',
    description: 'Churrasco misto, arroz, baiao, farofa, vinagrete e refrigerante.',
    price: 89,
    badge: 'Familia',
    imagePosition: '68% 57%',
  },
  {
    id: 'combo-delivery',
    category: 'combos',
    name: 'Combo Delivery Brasa',
    description: 'Duas marmitas mistas, porcao de batata e refrigerante 1 litro.',
    price: 59,
    badge: 'Delivery',
    imagePosition: '59% 63%',
  },
  {
    id: 'coca-litro',
    category: 'bebidas',
    name: 'Refrigerante 1L',
    description: 'Opcoes geladas para acompanhar marmitas, combos e espetinhos.',
    price: 10,
    badge: 'Gelada',
    imagePosition: '45% 58%',
  },
  {
    id: 'suco-natural',
    category: 'bebidas',
    name: 'Suco Natural',
    description: 'Cupuacu, acerola, maracuja ou abacaxi com hortela.',
    price: 8,
    badge: 'Natural',
    imagePosition: '39% 60%',
  },
]

const serviceHighlights = [
  {
    icon: Truck,
    title: 'Delivery pelo WhatsApp',
    text: 'O cliente monta o pedido e a mensagem ja chega organizada para atendimento.',
  },
  {
    icon: QrCode,
    title: 'QR Code nas mesas',
    text: 'Cada mesa abre o cardapio com identificacao propria para agilizar o salao.',
  },
  {
    icon: ReceiptText,
    title: 'Pedido acompanhado',
    text: 'Status visual de recebido, preparo e entrega para passar mais seguranca.',
  },
]

const tableSteps = [
  {
    label: 'Recebido',
    detail: 'Pedido chegou para a equipe conferir.',
  },
  {
    label: 'Em preparo',
    detail: 'Cozinha e churrasqueira em andamento.',
  },
  {
    label: 'Pronto',
    detail: 'A equipe ja pode levar para a mesa.',
  },
  {
    label: 'Entregue',
    detail: 'Mesa atendida com registro concluido.',
  },
]

const kitchenPreview = [
  { table: 'Mesa 05', order: '#1024', item: 'Combo Familia Nacional', status: 'Em preparo' },
  { table: 'Mesa 02', order: '#1025', item: 'Marmita Churrasco Mista', status: 'Recebido' },
  { table: 'Delivery', order: '#1026', item: 'Picanha Fatiada', status: 'Separando' },
]

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function readCart() {
  if (typeof window === 'undefined') return []

  try {
    const savedCart = window.localStorage.getItem(CART_KEY)
    return savedCart ? JSON.parse(savedCart) : []
  } catch {
    return []
  }
}

function getInitialTable() {
  if (typeof window === 'undefined') return '05'

  const tableParam = new URLSearchParams(window.location.search).get('mesa')
  return tableParam || '05'
}

function hasTableParam() {
  if (typeof window === 'undefined') return false

  return new URLSearchParams(window.location.search).has('mesa')
}

function formatCurrency(value) {
  return currency.format(value)
}

function formatTable(value) {
  const cleanValue = value.trim()

  if (!cleanValue) return '05'
  if (/^\d+$/.test(cleanValue)) return cleanValue.padStart(2, '0')

  return cleanValue
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function getCategoryName(id) {
  return categories.find((category) => category.id === id)?.name ?? 'Cardapio'
}

function App() {
  const [activeCategory, setActiveCategory] = useState('todos')
  const [searchTerm, setSearchTerm] = useState('')
  const [serviceMode, setServiceMode] = useState(hasTableParam() ? 'mesa' : 'delivery')
  const [table, setTable] = useState(getInitialTable)
  const [cart, setCart] = useState(readCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [note, setNote] = useState('')
  const [tableStatus, setTableStatus] = useState(1)
  const [tableNotice, setTableNotice] = useState('Pedido #1024 simulado para Mesa 05.')
  const [toast, setToast] = useState('')

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    if (!toast) return undefined

    const timeoutId = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timeoutId)
  }, [toast])

  const visibleProducts = useMemo(() => {
    const cleanSearch = searchTerm.trim().toLowerCase()

    return products.filter((product) => {
      const matchesCategory = activeCategory === 'todos' || product.category === activeCategory
      const matchesSearch =
        !cleanSearch ||
        `${product.name} ${product.description} ${product.badge}`
          .toLowerCase()
          .includes(cleanSearch)

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchTerm])

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )

  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  )

  const formattedTable = formatTable(table)

  const orderMessage = useMemo(() => {
    const lines = [
      'Ola, gostaria de fazer um pedido na Churrascaria Nacional:',
      '',
      serviceMode === 'mesa' ? `Mesa: ${formattedTable}` : 'Tipo: Delivery',
      '',
      'Itens:',
      ...cart.map(
        (item, index) =>
          `${index + 1}. ${item.quantity}x ${item.name} - ${formatCurrency(
            item.price * item.quantity,
          )}`,
      ),
      '',
      `Total: ${formatCurrency(subtotal)}`,
    ]

    if (note.trim()) lines.push(`Observacao: ${note.trim()}`)

    return lines.join('\n')
  }, [cart, formattedTable, note, serviceMode, subtotal])

  const addToCart = (product) => {
    setCart((currentCart) => {
      const currentItem = currentCart.find((item) => item.id === product.id)

      if (currentItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentCart, { ...product, quantity: 1 }]
    })

    setToast(`${product.name} entrou no pedido.`)
    setCartOpen(true)
  }

  const updateQuantity = (id, nextQuantity) => {
    setCart((currentCart) => {
      if (nextQuantity <= 0) return currentCart.filter((item) => item.id !== id)

      return currentCart.map((item) =>
        item.id === id ? { ...item, quantity: nextQuantity } : item,
      )
    })
  }

  const sendTableOrder = () => {
    if (!cart.length) {
      setToast('Adicione ao menos um item para enviar a mesa.')
      return
    }

    setServiceMode('mesa')
    setTableStatus(0)
    setTableNotice(`Pedido #1024 enviado para Mesa ${formattedTable}.`)
    setCartOpen(false)
    setToast('Pedido da mesa enviado para acompanhamento.')
  }

  const handleWaiterCall = () => {
    setServiceMode('mesa')
    setTableNotice(`Chamado de garcom registrado para Mesa ${formattedTable}.`)
    setToast('Chamado enviado para a equipe.')
  }

  const handlePaymentRequest = () => {
    setServiceMode('mesa')
    setTableNotice(`Conta solicitada para Mesa ${formattedTable}.`)
    setToast('Pedido de conta enviado.')
  }

  const advanceTableStatus = () => {
    setTableStatus((currentStatus) => (currentStatus + 1) % tableSteps.length)
  }

  const scrollToMenu = () => {
    document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTable = () => {
    document.getElementById('mesa-demo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <Header itemCount={itemCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-media" src={heroImage} alt="Churrasco na brasa com acompanhamentos" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="hero-copy">
              <div className="hero-brand-card">
                <img src={logoImage} alt="Logo Churrascaria Nacional" />
                <span>Modelo demonstrativo</span>
              </div>

              <div className="status-row">
                <span className="fire-pill">
                  <Flame size={16} aria-hidden="true" />
                  Brasa acesa
                </span>
                <small>
                  <Clock3 size={16} aria-hidden="true" />
                  {store.hours}
                </small>
              </div>

              <h1 id="hero-title">{store.name}</h1>
              <p>
                Cardapio digital para vender no delivery, organizar pedidos pelo WhatsApp e
                modernizar o atendimento nas mesas com QR Code.
              </p>

              <div className="hero-actions">
                <button className="primary-button" type="button" onClick={scrollToMenu}>
                  Ver cardapio
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <button className="secondary-button" type="button" onClick={scrollToTable}>
                  <QrCode size={18} aria-hidden="true" />
                  Experiencia na mesa
                </button>
              </div>
            </div>

            <aside className="hero-order" aria-label="Pedido em destaque">
              <span className="eyebrow">Pedido sugerido</span>
              <h2>Combo Familia Nacional</h2>
              <p>Churrasco misto, arroz, baiao, farofa, vinagrete e refrigerante.</p>
              <div className="hero-price">
                <small>a partir de</small>
                <strong>{formatCurrency(89)}</strong>
              </div>
              <button
                type="button"
                onClick={() => addToCart(products.find((product) => product.id === 'combo-familia'))}
              >
                <Plus size={18} aria-hidden="true" />
                Adicionar combo
              </button>
            </aside>
          </div>
        </section>

        <section className="proof-strip" aria-label="Resumo do atendimento">
          <div>
            <strong>Delivery rapido</strong>
            <span>Pedido completo pronto para enviar no WhatsApp.</span>
          </div>
          <div>
            <strong>QR por mesa</strong>
            <span>Exemplo: /mesa/05 com identificacao automatica.</span>
          </div>
          <div>
            <strong>Status visual</strong>
            <span>Recebido, em preparo, pronto e entregue.</span>
          </div>
          <div>
            <strong>Endereço</strong>
            <span>{store.address}</span>
          </div>
        </section>

        <section className="service-switch" aria-label="Tipo de atendimento">
          <div>
            <span className="eyebrow">Atendimento</span>
            <h2>Escolha como o pedido sera montado</h2>
          </div>

          <div className="mode-tools">
            <div className="mode-toggle" role="group" aria-label="Tipo de atendimento">
              <button
                className={serviceMode === 'delivery' ? 'active' : ''}
                type="button"
                onClick={() => setServiceMode('delivery')}
              >
                <Truck size={17} aria-hidden="true" />
                Delivery
              </button>
              <button
                className={serviceMode === 'mesa' ? 'active' : ''}
                type="button"
                onClick={() => setServiceMode('mesa')}
              >
                <QrCode size={17} aria-hidden="true" />
                Mesa QR
              </button>
            </div>

            {serviceMode === 'mesa' ? (
              <label className="table-input">
                <MapPin size={17} aria-hidden="true" />
                <input
                  value={table}
                  onChange={(event) => setTable(event.target.value)}
                  aria-label="Numero da mesa"
                  placeholder="Mesa"
                  inputMode="numeric"
                />
              </label>
            ) : null}
          </div>
        </section>

        <section className="features-band" aria-label="Diferenciais do sistema">
          {serviceHighlights.map((item) => {
            const Icon = item.icon

            return (
              <article className="feature-item" key={item.title}>
                <span>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </article>
            )
          })}
        </section>

        <section className="menu-workspace" id="cardapio">
          <div className="menu-column">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Cardapio digital</span>
                <h2>Monte o pedido na brasa</h2>
              </div>

              <label className="search-field">
                <Search size={18} aria-hidden="true" />
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Buscar item"
                  aria-label="Buscar produto"
                />
                {searchTerm ? (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Limpar busca"
                    title="Limpar busca"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                ) : null}
              </label>
            </div>

            <div className="category-tabs" aria-label="Categorias">
              {categories.map((category) => (
                <button
                  className={activeCategory === category.id ? 'active' : ''}
                  type="button"
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <span>{category.name}</span>
                  <small>{category.description}</small>
                </button>
              ))}
            </div>

            <div className="menu-summary">
              <span>{visibleProducts.length} itens encontrados</span>
              <strong>{activeCategory === 'todos' ? 'Cardapio completo' : getCategoryName(activeCategory)}</strong>
            </div>

            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard product={product} onAdd={() => addToCart(product)} key={product.id} />
              ))}
            </div>

            {!visibleProducts.length ? (
              <div className="empty-state">
                <Search size={24} aria-hidden="true" />
                <strong>Nenhum item encontrado</strong>
              </div>
            ) : null}
          </div>

          <CartPanel
            cart={cart}
            cartOpen={cartOpen}
            formattedTable={formattedTable}
            itemCount={itemCount}
            note={note}
            orderMessage={orderMessage}
            serviceMode={serviceMode}
            subtotal={subtotal}
            onClose={() => setCartOpen(false)}
            onOpen={() => setCartOpen(true)}
            onNoteChange={setNote}
            onQuantityChange={updateQuantity}
            onSendTableOrder={sendTableOrder}
          />
        </section>

        <section className="table-experience" id="mesa-demo" aria-labelledby="table-title">
          <div className="table-copy">
            <span className="eyebrow">Experiencia na mesa</span>
            <h2 id="table-title">QR Code que transforma atendimento em fluxo</h2>
            <p>
              O cliente escaneia a mesa, escolhe os itens, chama a equipe, pede a conta e acompanha
              cada etapa sem depender de uma conversa solta.
            </p>

            <div className="table-actions">
              <button className="primary-button" type="button" onClick={handleWaiterCall}>
                <Bell size={18} aria-hidden="true" />
                Chamar garcom
              </button>
              <button className="secondary-light-button" type="button" onClick={handlePaymentRequest}>
                <CreditCard size={18} aria-hidden="true" />
                Pedir conta
              </button>
            </div>
          </div>

          <div className="phone-demo" aria-label="Simulacao de pedido na mesa">
            <div className="phone-top">
              <span>Mesa {formattedTable}</span>
              <strong>{tableNotice}</strong>
            </div>

            <ol className="status-timeline">
              {tableSteps.map((step, index) => (
                <li
                  className={`${index < tableStatus ? 'complete' : ''} ${
                    index === tableStatus ? 'current' : ''
                  }`}
                  key={step.label}
                >
                  <span>
                    {index < tableStatus ? (
                      <Check size={15} aria-hidden="true" />
                    ) : (
                      <Flame size={15} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <strong>{step.label}</strong>
                    <small>{step.detail}</small>
                  </div>
                </li>
              ))}
            </ol>

            <button className="simulate-button" type="button" onClick={advanceTableStatus}>
              <CheckCircle2 size={18} aria-hidden="true" />
              Simular proximo status
            </button>
          </div>
        </section>

        <section className="kitchen-preview" aria-labelledby="kitchen-title">
          <div>
            <span className="eyebrow">Visao da equipe</span>
            <h2 id="kitchen-title">Pedidos organizados para salao, cozinha e delivery</h2>
          </div>

          <div className="queue-list">
            {kitchenPreview.map((item) => (
              <article className="queue-row" key={item.order}>
                <span>{item.order}</span>
                <div>
                  <strong>{item.item}</strong>
                  <small>{item.table}</small>
                </div>
                <em>{item.status}</em>
              </article>
            ))}
          </div>
        </section>
      </main>

      <a
        className="whatsapp-float"
        href={buildWhatsAppUrl('Ola! Gostaria de fazer um pedido na Churrascaria Nacional.')}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={19} aria-hidden="true" />
        WhatsApp
      </a>

      {toast ? (
        <div className="toast" role="status">
          <Check size={17} aria-hidden="true" />
          {toast}
        </div>
      ) : null}
    </div>
  )
}

function Header({ itemCount, onCartOpen }) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Churrascaria Nacional">
        <img src={logoImage} alt="" aria-hidden="true" />
        <span>
          <strong>{store.name}</strong>
          <small>{store.tagline}</small>
        </span>
      </a>

      <nav className="top-actions" aria-label="Acoes rapidas">
        <a
          className="action-button"
          href={buildWhatsAppUrl('Ola! Gostaria de fazer um pedido na Churrascaria Nacional.')}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button className="cart-button" type="button" onClick={onCartOpen} title="Abrir pedido">
          <ShoppingBag size={18} aria-hidden="true" />
          <span>{itemCount}</span>
        </button>
      </nav>
    </header>
  )
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-photo">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          style={{ objectPosition: product.imagePosition }}
        />
        <span>{product.badge}</span>
      </div>

      <div className="product-info">
        <div>
          <span className="product-kicker">{getCategoryName(product.category)}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>

        <div className="product-footer">
          <strong>{formatCurrency(product.price)}</strong>
          <button type="button" onClick={onAdd}>
            <Plus size={18} aria-hidden="true" />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  )
}

function CartPanel({
  cart,
  cartOpen,
  formattedTable,
  itemCount,
  note,
  orderMessage,
  serviceMode,
  subtotal,
  onClose,
  onOpen,
  onNoteChange,
  onQuantityChange,
  onSendTableOrder,
}) {
  const isTableMode = serviceMode === 'mesa'

  return (
    <>
      <button
        className={cartOpen ? 'drawer-backdrop visible' : 'drawer-backdrop'}
        type="button"
        onClick={onClose}
        aria-label="Fechar pedido"
      />

      <aside className={cartOpen ? 'cart-panel open' : 'cart-panel'} aria-label="Resumo do pedido">
        <div className="cart-head">
          <div>
            <span className="eyebrow">{isTableMode ? `Mesa ${formattedTable}` : 'Delivery'}</span>
            <h2>Resumo do pedido</h2>
          </div>
          <button className="icon-close" type="button" onClick={onClose} aria-label="Fechar" title="Fechar">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-items">
          {cart.length ? (
            cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <small>{formatCurrency(item.price * item.quantity)}</small>
                </div>

                <div className="quantity-control" aria-label={`Quantidade de ${item.name}`}>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                    aria-label={`Diminuir ${item.name}`}
                    title="Diminuir"
                  >
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                    aria-label={`Aumentar ${item.name}`}
                    title="Aumentar"
                  >
                    <Plus size={15} aria-hidden="true" />
                  </button>
                  <button
                    className="remove-item"
                    type="button"
                    onClick={() => onQuantityChange(item.id, 0)}
                    aria-label={`Remover ${item.name}`}
                    title="Remover"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-cart">
              <ShoppingBag size={25} aria-hidden="true" />
              <strong>Pedido vazio</strong>
            </div>
          )}
        </div>

        <label className="note-field">
          <span>Observacao</span>
          <textarea
            value={note}
            onChange={(event) => onNoteChange(event.target.value)}
            placeholder={isTableMode ? 'Ex: sem cebola, carne bem passada.' : 'Ex: endereco e referencia.'}
            rows="4"
          />
        </label>

        <div className="cart-total">
          <span>{itemCount} {itemCount === 1 ? 'item' : 'itens'}</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>

        {isTableMode ? (
          <button className="checkout-button" type="button" onClick={onSendTableOrder}>
            <Bell size={18} aria-hidden="true" />
            Enviar para mesa
          </button>
        ) : (
          <a
            className={`checkout-button ${cart.length ? '' : 'disabled'}`}
            href={cart.length ? buildWhatsAppUrl(orderMessage) : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!cart.length}
            onClick={(event) => {
              if (!cart.length) event.preventDefault()
            }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            Enviar pelo WhatsApp
          </a>
        )}
      </aside>

      <button className="floating-cart" type="button" onClick={onOpen}>
        <span className="floating-icon">
          <ShoppingBag size={20} aria-hidden="true" />
          {itemCount ? <em>{itemCount}</em> : null}
        </span>
        <span>{isTableMode ? `Mesa ${formattedTable}` : 'Ver pedido'}</span>
        <strong>{formatCurrency(subtotal)}</strong>
      </button>
    </>
  )
}

export default App
