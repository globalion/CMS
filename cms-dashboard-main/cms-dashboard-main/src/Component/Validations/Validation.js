import React from 'react'

export const Validation = () => {
    return {
        EmailValidation: (e) => {
            const data = e?.target?.value;
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]/;
            const isValidEmail = emailRegex.test(data);
            var message = document.getElementById("email");

            // if (!message) {
            //     console.error("Element with ID 'Email' not found");
            //     return;
            // }

            // Check the conditions
            if (!data) {
                message.innerHTML = "Please enter an email";
                message.style.color = "red";
            } else if (isValidEmail) {
                message.innerHTML = "";
                message.style.color = "";
            } else {
                message.innerHTML = "Invalid Email";
                message.style.color = "red";
            }
        },

        // Validation for password

        validatePassword: (e) => {
            const minLength = 8;
            var data = e.target.value;

            const uppercaseRegex = /[A-Z]/;
            const lowercaseRegex = /[a-z]/;
            const digitRegex = /\d/;
            const specialCharRegex = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
            // Check  the all conditon
            if (
                uppercaseRegex.test(data) === true &&
                lowercaseRegex.test(data) === true &&
                digitRegex.test(data) === true &&
                specialCharRegex.test(data) === true &&
                data.length >= minLength
            ) {
                var messege = document.getElementById("password");
                messege.innerHTML = "";
                messege.style.color = "red";
            } else {
                var messege = document.getElementById("password");
                messege.innerHTML =
                    "Requires at least 8 characters";
                messege.style.color = "red";
            }
            // ,including letters numbers and special character.
            if (e.target.value === "") {
                var messege = document.getElementById("password");
                messege.innerHTML = "";
                messege.style.color = "";
            }
        },
    }
}