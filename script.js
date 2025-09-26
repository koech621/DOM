document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete movies
    list.addEventListener("click", function (e) {
        if (e.target.className == 'delete') {
            const li = e.target.parentElement;
            li.parentNode.removeChild(li);
        }
    })
    list.addEventListener("click", function (e) {
        if (e.target.className == 'edit') {
            const li = e.target.parentElement;
            const movieNameSpan = li.querySelector('.name');
            const currentName = movieNameSpan.textContent;

            // Prevent multiple edits at once
            if (li.querySelector('input.edit-input')) return;

            // Create input and buttons
            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentName;
            input.className = 'edit-input';

            const saveBtn = document.createElement('span');
            saveBtn.textContent = 'Save';
            saveBtn.className = 'save';

            const cancelBtn = document.createElement('span');
            cancelBtn.textContent = 'Cancel';
            cancelBtn.className = 'cancel';

            // Hide the name and edit button
            movieNameSpan.style.display = 'none';
            e.target.style.display = 'none';

            // Insert input and buttons
            li.insertBefore(input, li.querySelector('.delete'));
            li.insertBefore(saveBtn, li.querySelector('.delete'));
            li.insertBefore(cancelBtn, li.querySelector('.delete'));
        }
        // Save edited name
        if (e.target.className == 'save') {
            const li = e.target.parentElement;
            const input = li.querySelector('input.edit-input');
            const movieNameSpan = li.querySelector('.name');
            const editBtn = li.querySelector('.edit');
            const newName = input.value.trim();
            if (newName) {
                movieNameSpan.textContent = newName;
            }
            // Restore UI
            movieNameSpan.style.display = '';
            editBtn.style.display = '';
            input.remove();
            li.querySelector('.save').remove();
            li.querySelector('.cancel').remove();
        }
        // Cancel editing
        if (e.target.className == 'cancel') {
            const li = e.target.parentElement;
            const input = li.querySelector('input.edit-input');
            const movieNameSpan = li.querySelector('.name');
            const editBtn = li.querySelector('.edit');
            // Restore UI
            movieNameSpan.style.display = '';
            editBtn.style.display = '';
            input.remove();
            li.querySelector('.save').remove();
            li.querySelector('.cancel').remove();
        }
    });

    //add movie
    const addMovieForm = forms['add-movie'];
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }

        const li = document.createElement('li');
        const movieName = document.createElement('span');
        const editBtn = document.createElement('span');
        const deleteBtn = document.createElement('span');

        // adding content
        movieName.textContent = value;
        editBtn.innerHTML = '<i class="fas fa-pen"></i>';
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';

        // adding classes
        movieName.classList.add('name');
        editBtn.classList.add('edit');
        deleteBtn.classList.add('delete');

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
        // reset the form
        addMovieForm.reset();
    });

});