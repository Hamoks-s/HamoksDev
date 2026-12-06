function headerLinksActive(type){
    
    const headerLinks = document.querySelectorAll("nav a")

    headerLinks.forEach(link => { 
        link.classList = ""
        if (type == "projects" && link.ariaLabel == "projects"){
            link.classList.add("is-active")
        } else if (type == "tools" && link.ariaLabel == "tools"){
            link.classList.add("is-active")
        }else if (type == "about" && link.ariaLabel == "about"){
            link.classList.add("is-active")
        }
    })
    
}