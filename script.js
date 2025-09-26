const body = document.querySelector('body')
body.style.fontFamily = 'Outfit'
body.style.backgroundColor = '#121826'
body.style.padding = '60px 20px 40px 20px'

const header = document.createElement('header')
header.style.display = 'flex'
header.style.flexDirection = 'column'
header.style.alignItems = 'center'
header.style.gap = '12px'
header.style.marginBottom = '50px'
//-----------------------------------------------titulo---------------------------------------------
const tituloP = document.createElement('h1')
tituloP.innerHTML = 'Quality feedbacks for <br> your SaaS products'
tituloP.style.fontSize ='2.5rem'
tituloP.style.color = '#E5E7EB'
tituloP.style.display = 'flex'
tituloP.style.justifyContent = 'center'
tituloP.style.textAlign ='center'
tituloP.style.fontWeight = '600'
tituloP.style.lineHeight = '1.2'
tituloP.style.maxWidth = '820px'
tituloP.style.margin = '0 auto 15px auto'
//-----------------------------------------------subtitulo---------------------------------------------
const parrafoP = document.createElement('p')
parrafoP.innerText = 'The blocks & components you need'
parrafoP.style.fontSize = '1rem'
parrafoP.style.fontWeight = '400'
parrafoP.style.color = '#E5E7EB'
parrafoP.style.textAlign = 'center'

header.appendChild(tituloP)
header.appendChild(parrafoP)
body.appendChild(header)

const main = document.createElement('main')
main.style.display = 'flex'
main.style.flexWrap = 'wrap'
main.style.justifyContent = 'center' 
//---------------------------------------------cards container-------------------------------------------
const section = document.createElement('section')
section.style.display = 'flex'
section.style.flexWrap = 'wrap'
section.style.gap = '40px'
section.style.justifyContent = 'center'
section.style.maxWidth = '1100px'
//------------------------------------------------función------------------------------------------------
function createCard(icon,color,title,p,imageURL){
    const card = document.createElement('div')
    card.style.backgroundColor = '#212936'
    card.style.width = '315px'
    card.style.borderRadius = '20px'
    card.style.padding = '25px'
    card.style.display ='flex'
    card.style.flexDirection = 'column'
    card.style.boxShadow = '0 4px 18px rgba(2,6,23,0.6)'

    const cardIcon = document.createElement('p')
    cardIcon.textContent = icon
    cardIcon.style.width = '50px'
    cardIcon.style.height = '50px'
    cardIcon.style.backgroundColor =color
    cardIcon.style.borderRadius = '25px'
    cardIcon.style.textAlign = 'center'
    cardIcon.style.alignContent ='center'
    cardIcon.style.fontSize = '1.3rem'
    cardIcon.style.marginBottom = '15px'

    const cardTitulo = document.createElement('h3')
    cardTitulo.textContent = title
    cardTitulo.style.color = '#E5E7EB'
    cardTitulo.style.marginBottom = '15px'
    cardTitulo.style.fontSize = '1.25rem'
    cardTitulo.style.fontWeight = '600'

    const cardParrafo = document.createElement('p')
    cardParrafo.textContent = p
    cardParrafo.style.color = '#E5E7EB' 
    cardParrafo.style.marginBottom = '20px'
    cardParrafo.style.fontSize = '1rem' 
    cardParrafo.style.fontWeight ='400'
    
    const cardImg = document.createElement('img')
    cardImg.src=imageURL
    cardImg.style.width = '270px'
    cardImg.style.height = '195px'
    cardImg.style.borderRadius = '15px'
    
    card.appendChild(cardIcon)
    card.appendChild(cardTitulo)
    card.appendChild(cardParrafo)
    card.appendChild(cardImg)
    return card
}
const card1 = createCard('✋', '#FCEED8','Collect Feedback at Multiple Touchpoints','Provide a comprehensive  nderstanding of the customer experience.','resources/photo_2@2x.png')

const card2 = createCard('🥅','#DEE9FC','Ask Targeted and Specific Questions','Avoid vague or open-ended questions that may not yield actionable insights.','resources/photo_1@2x.png')

const card3 = createCard('💬','#FBE5E6','Prioritize and Respond to Feedback',"Communicate the changes or improvements you've made in response to their feedback.", 'resources/photo_3@2x.png')

section.appendChild(card1)
section.appendChild(card2)
section.appendChild(card3)
main.appendChild(section)
body.appendChild(main)