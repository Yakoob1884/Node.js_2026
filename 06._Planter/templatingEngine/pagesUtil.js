import { constructPage, readPage } from "./templatingEngine.js"


const frontpage = readPage('public/pages/frontpage/frontpage.html') 
const about = readPage('public/pages/about/about.html')
const contact = readPage('public/pages/contact/contact.html')

export const frontpagePage = constructPage(frontpage,{
    cssLink: `<link rel="stylesheet" href="/pages/frontpage/frontpage.css">`,
    tabTitle: "Planter | Home"
})

export const aboutPage = constructPage(about,{
    tabTitle: "Planter | About"
})

export const contactPage = constructPage(contact,{
    tabTitle: "Planter | Contact"
})

