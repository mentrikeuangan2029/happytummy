const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => menuOpenButton.click ());

const recipeButtons = document.querySelectorAll(".recipe-btn");

recipeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const recipeItem = button.closest(".recipe-item");
        const detail = recipeItem.querySelector(".recipe-detail");

        detail.classList.toggle("show");

        button.textContent = detail.classList.contains("show")
            ? "Hide Recipe"
            : "View Recipe";
    });
});

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  spaceBetween: 25,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    }
  }
});


const form = document.getElementById("commentForm");
const nameInput = document.getElementById("username");
const commentInput = document.getElementById("commentText");
const commentList = document.getElementById("commentList");

// Load comments when page opens
document.addEventListener("DOMContentLoaded", loadComments);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const comment = commentInput.value.trim();

    if (name === "" || comment === "") return;

    const newComment = {
        name: name,
        text: comment
    };

    saveComment(newComment);
    addCommentToPage(newComment);

    form.reset();
});

function saveComment(comment) {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.push(comment);
    localStorage.setItem("comments", JSON.stringify(comments));
}

function loadComments() {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.forEach(addCommentToPage);
}

function addCommentToPage(comment) {
    const commentDiv = document.createElement("div");
    commentDiv.classList.add("comment-item");

    commentDiv.innerHTML = `
        <h4>${comment.name}</h4>
        <p>${comment.text}</p>
    `;

    commentList.appendChild(commentDiv);
}
