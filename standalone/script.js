const filterButtons = [...document.querySelectorAll('.filter')]
const courseCards = [...document.querySelectorAll('.course-card')]
const searchInput = document.querySelector('#course-search')
const emptyState = document.querySelector('#empty-state')
let selectedCategory = 'All'

function updateCourses() {
  const query = searchInput.value.trim().toLowerCase()
  let visibleCount = 0

  courseCards.forEach((card) => {
    const matchesCategory = selectedCategory === 'All' || card.dataset.category === selectedCategory
    const matchesSearch = card.dataset.search.includes(query)
    const visible = matchesCategory && matchesSearch
    card.hidden = !visible
    if (visible) visibleCount += 1
  })

  emptyState.hidden = visibleCount !== 0
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedCategory = button.dataset.filter
    filterButtons.forEach((item) => {
      const isSelected = item === button
      item.classList.toggle('active', isSelected)
      item.setAttribute('aria-pressed', String(isSelected))
    })
    updateCourses()
  })
})

searchInput.addEventListener('input', updateCourses)

const menuToggle = document.querySelector('.menu-toggle')
const navigation = document.querySelector('.navigation')
menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open')
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open')
    menuToggle.setAttribute('aria-expanded', 'false')
  })
})

const dialog = document.querySelector('#application-dialog')
const dialogRole = document.querySelector('#dialog-role')
const dialogCompany = document.querySelector('#dialog-company')
const dialogMark = document.querySelector('#dialog-mark')
const applicationMessage = document.querySelector('#application-message')

document.querySelectorAll('.open-opportunity').forEach((button) => {
  button.addEventListener('click', () => {
    dialogRole.textContent = button.dataset.role
    dialogCompany.textContent = `${button.dataset.company} · Virtual`
    dialogMark.textContent = button.dataset.company.charAt(0)
    applicationMessage.hidden = true
    dialog.showModal()
  })
})

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close())
document.querySelector('#apply-button').addEventListener('click', () => {
  applicationMessage.hidden = false
})
