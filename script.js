    const API = 'https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json'

    // ── Fetch ──────────────────────────────
    const getCoffees = async () => {
      const consulta = await fetch(API)
      const cafes    = await consulta.json()
      return cafes
    }

    // ── DOM ────────────────────────────────
    const lista = document.querySelector('#lista')
    let todosLosCafes = []   // guardamos para el filtro

    const crearCard = (cafe, index) => {
      const card = document.createElement('div')
      card.className = 'card'
      card.style.animationDelay = `${index * 60}ms`

      // ── Imagen + badge Popular
      const imgWrapper = document.createElement('div')
      imgWrapper.className = 'img-wrapper'

      const img = document.createElement('img')
      img.src = cafe.image
      img.alt = cafe.name
      imgWrapper.appendChild(img)

      if (cafe.popular) {
        const badgePopular = document.createElement('span')
        badgePopular.className = 'badge-popular'
        badgePopular.textContent = 'Popular'
        imgWrapper.appendChild(badgePopular)
      }

      // ── Card body
      const cardBody = document.createElement('div')
      cardBody.className = 'card-body'

      // nombre + precio
      const cardTitle = document.createElement('div')
      cardTitle.className = 'card-title'

      const nombre = document.createElement('span')
      nombre.className = 'cafe-nombre'
      nombre.textContent = cafe.name

      const precio = document.createElement('span')
      precio.className = 'cafe-precio'
      precio.textContent = cafe.price ?? 'N/A'

      cardTitle.appendChild(nombre)
      cardTitle.appendChild(precio)

      // rating / sold out
      const cardRating = document.createElement('div')
      cardRating.className = 'card-rating'

      if (cafe.available === false) {
        const soldOut = document.createElement('span')
        soldOut.className = 'sold-out-label'
        soldOut.textContent = 'Sold out'
        cardRating.appendChild(soldOut)
      } else {
        const star = document.createElement('span')
        star.className = 'star-icon'
        star.textContent = '★'

        const ratingNum = document.createElement('span')
        ratingNum.className = 'rating-num'
        ratingNum.textContent = cafe.rating ?? '–'

        const votes = document.createElement('span')
        votes.textContent = cafe.votes ? `(${cafe.votes} votes)` : ''

        cardRating.appendChild(star)
        cardRating.appendChild(ratingNum)
        cardRating.appendChild(votes)
      }

      cardBody.appendChild(cardTitle)
      cardBody.appendChild(cardRating)

      card.appendChild(imgWrapper)
      card.appendChild(cardBody)

      return card
    }

    const renderLista = (cafes) => {
      lista.innerHTML = ''
      cafes.forEach((cafe, i) => {
        lista.appendChild(crearCard(cafe, i))
      })
    }

    const fillList = async () => {
      todosLosCafes = await getCoffees()
      renderLista(todosLosCafes)
    }

    // ── Filtros ────────────────────────────
    document.querySelectorAll('.filtro-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'))
        btn.classList.add('activo')

        const filtro = btn.dataset.filtro
        const cafesFiltrados = filtro === 'available'
          ? todosLosCafes.filter(c => c.available !== false)
          : todosLosCafes

        renderLista(cafesFiltrados)
      })
    })

    fillList()