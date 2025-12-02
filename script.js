document.addEventListener("DOMContentLoaded", function(){
	const menuButton = document.getElementById("menu-button");
	const navList = document.querySelector('.nav-bar ul');

	if(menuButton &&navList){
		menuButton.addEventListener('click',function(){
			navList.classList.toggle('open');

			const isOpen = navList.classList.contains('open');
			menuButton.setAttribute('aria-expanded',isOpen);

			menuButton.textContent = isOpen ? 'X' : '☰';
		});
	}

	const form = document.getElementById('contact-form');
	const formMsg = document.getElementById('form-msg');

	if (form && formMsg){
		form.addEventListener('submit',function(event){
			event.preventDefault();

			const name = form.name.value.trim();
			const email = form.email.value.trim();
			const message = form.message.value.trim();

			if (!name || !email || !message){
				formMsg.textContent = "Please fill in all the fields!";
				formMsg.style.color = 'salmon';
				return;
			}

			if(!email.includes('@')){
				formMsg.textContent = "Please enter a valid email.";
				formMsg.style.color = "salmon";
				return;
			}

			formMsg.textContent = "Thank you! Your message has been received successfully!";
			formMsg.style.color = "lightgreen";
			form.reset();
		});
	}
});