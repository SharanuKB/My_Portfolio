// =====================================
// 1. GitHub Username
// =====================================

const username = "SharanuKB";

// =====================================
// 2. Update Current Year
// =====================================

document.getElementById("year").textContent = new Date().getFullYear();

// =====================================
// 3. Developer Role Animation
// =====================================

const roles = [
"Python Developer",
"Full Stack Developer",
"Software Engineer"
];

const roleElement = document.getElementById("roleText");

let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = true;

function animateRole() {

const current = roles[roleIndex];

roleElement.textContent = current.slice(0, letterIndex);

if (deleting) {

    letterIndex--;

    if (letterIndex < 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        letterIndex = 0;
    }

} else {

    letterIndex++;

    if (letterIndex > roles[roleIndex].length) {

        deleting = true;

        setTimeout(animateRole, 1250);

        return;
    }
}

setTimeout(animateRole, deleting ? 55 : 95);

}

setTimeout(animateRole, 1250);

// =====================================
// 4. Scroll Reveal Animation
// =====================================

const revealObserver = new IntersectionObserver(entries => {

entries.forEach(entry => {

    if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
    }

});

}, {
threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(section => {

revealObserver.observe(section);

});

// =====================================
// 5. Fetch GitHub Profile and Repositories
// =====================================

async function loadGitHub() {

const status = document.getElementById("status");

const grid = document.getElementById("repoGrid");

try {

    const [userResponse, repoResponse] = await Promise.all([

        fetch(`https://api.github.com/users/${username}`),

        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)

    ]);

    if (!userResponse.ok || !repoResponse.ok) {

        throw new Error(
            "GitHub could not return the public profile right now."
        );

    }

    const user = await userResponse.json();

    const repos = await repoResponse.json();


    // Update GitHub Profile Information

    document.getElementById("avatar").src = user.avatar_url;

    document.getElementById("displayName").textContent =
        "SHARANABASAPPA";

    document.getElementById("reposCount").textContent =
        user.public_repos;

    document.getElementById("followersCount").textContent =
        user.followers;

    document.getElementById("followingCount").textContent =
        user.following;


    // Filter Repositories

    const visibleRepos = repos
        .filter(repo => !repo.fork)
        .slice(0, 9);


    // Clear Previous Projects

    grid.innerHTML = "";


    // Display Repository Cards

    visibleRepos.forEach(repo => {

        const card = document.createElement("article");

        card.className = "project";


        // Repository Name

        const title = document.createElement("h3");

        title.textContent = repo.name;


        // Repository Description

        const description = document.createElement("p");

        description.textContent =
            repo.description || "A project repository by Sharanu.";


        // Repository Information

        const meta = document.createElement("div");

        meta.className = "project-meta";


        const language = document.createElement("span");

        language.textContent = repo.language || "Code";


        const stars = document.createElement("span");

        stars.textContent = `★ ${repo.stargazers_count}`;


        const forks = document.createElement("span");

        forks.textContent = `⑂ ${repo.forks_count}`;


        meta.append(language, stars, forks);


        // Repository Link

        const link = document.createElement("a");

        link.className = "link";

        link.href = repo.html_url;

        link.target = "_blank";

        link.rel = "noopener";

        link.textContent = "View repository ↗";


        // Add Elements to Card

        card.append(
            title,
            description,
            meta,
            link
        );


        // Add Card to Grid

        grid.appendChild(card);

    });


    // Update Status

    status.textContent = visibleRepos.length
        ? "Showing your latest updated public projects."
        : "No public repositories found.";

}

catch (error) {

    status.textContent =
        error.message + " You can still visit github.com/SharanuKB.";

    status.className = "error";

}

}

// =====================================
// 6. Load GitHub Data
// =====================================

loadGitHub();