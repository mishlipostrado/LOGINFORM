const 
	f = document.getElementById('f'),
	e = document.getElementById('e'),
	p = document.getElementById('p'),
	t = document.getElementById('t'),
	m = document.getElementById('m');

t.onclick = () => {
	if (p.type === "password") {
		p.type = "text";
		t.innerText = "Hide";
	} else {
		p.type = "password";
		t.innerText = "Show";
	}
};

f.onsubmit = (event) => {
	event.preventDefault();
	m.innerText = ""; 


	const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!reg.test(e.value)) {
			m.style.color = "red";
			m.innerText = "Invalid email format";
		} else if (p.value.length < 8) {
    			m.style.color = "red";
    			m.innerText = "Password must be at least 8 characters";	
		} else {
    			m.style.color = "green";
    			m.innerText = "Login Successful!";
    		f.reset();   
	}
};
