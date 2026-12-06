const tagline = document.getElementById('tagline');

if (tagline) {
    const text = tagline.dataset.text;
    let count = 0;

    tagline.classList.add('is-typing');
    tagline.innerHTML = '<span class="tagline-typed"></span><span class="tagline-hidden"></span>';
    const typed = tagline.children[0];
    const hidden = tagline.children[1];
    hidden.textContent = text;

    function typeNext() {
        count++;
        typed.textContent = text.slice(0, count);
        hidden.textContent = text.slice(count);

        if (count < text.length) {
            setTimeout(typeNext, 48 + Math.random() * 55); // random delay so it feels human
        }
    }

    setTimeout(typeNext, 900); // wait for the title animation
}

function setProjectCount(){
    let countText

    if (PROJECTS.length === 1){
        countText = " projekt"
    } else if (PROJECTS.length < 5 && PROJECTS.length > 1){
        countText = " projekty"
    } else{
        countText = " projektov"
    }

    document.getElementById("project-count").textContent = PROJECTS.length + countText
}

setProjectCount()

const projectGrid = document.querySelector(".project-grid")
let cardTemplate

async function load() {
    const response = await fetch("/templates/project-card.html");

    if (!response.ok) {
        console.error("Could not load the card");
        return;
    }
    cardTemplate = await response.text();
}

async function createCards() {
    await load()

    PROJECTS.forEach(project => {
        let projectCard = document.createElement("div")
        projectCard.innerHTML = cardTemplate
        projectCard = projectCard.firstElementChild

        const projectImage = projectCard.querySelector(".project-image")

        projectCard.href = project.article_url

        projectImage.src = project.image_url
        projectImage.alt = project.alt

        projectCard.querySelector(".project-info h3").textContent = project.title

        projectCard.querySelector(".project-subtext").textContent = project.subtitle

        for (const tag of project.tags){
            const span = document.createElement("span");
            span.textContent = tag;
            projectCard.querySelector(".project-tags").appendChild(span)
        }

        projectGrid.appendChild(projectCard)
    });
}

createCards()

// header link
Promise.all([headerReady]).then(() => headerLinksActive("projects"));
