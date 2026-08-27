const form = document.querySelector("#formulaire-commentaires");
const nameInput = document.querySelector("#name");
const commentInput = document.querySelector("#commentaire");
const errorMessage = document.querySelector("#error-message");
const commentsList = document.querySelector("#liste-commentaires");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const comment = commentInput.value.trim();

    if (name.length < 2) {
        errorMessage.textContent = "Le nom doit contenir au moins 2 caractères";
        errorMessage.style.display = "block";
        return;
    }

    if (comment.length < 10) {
        errorMessage.textContent = "Le commentaire doit contenir au minimum 10 caractères.";
        errorMessage.style.display = "block";
        return;
    }

    errorMessage.style.display = "none";

    const commentCard = document.createElement("div");

    commentCard.className = "commentaires";

    const commentHeader = document.createElement("div");

    commentHeader.className = "comment-header";

    const author = document.createElement("p");

    author.className = "commentaire-auteur";
    author.textContent = name;

    const commentText = document.createElement("p");

    commentText.className = "commentaire-text";
    commentText.textContent = comment;

    const deleteButton = document.createElement("button");

    deleteButton.className = "bouton-supp";
    deleteButton.textContent = "🗑  Supprimer";
    deleteButton.addEventListener("click", function () {
        commentCard.remove();

    });

    commentHeader.appendChild(author);
    commentCard.appendChild(commentHeader);
    commentCard.appendChild(commentText);
    commentCard.appendChild(deleteButton)
    commentsList.appendChild(commentCard);

    form.reset();
});