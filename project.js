

function login(){

  let username = document.getElementById('username').value;
  let password = document.getElementById('password').value;

  if(username === 'ameer' && password === '1234'){

    document.getElementById('loginPage').style.display = 'none';

    document.getElementById('websiteContent').style.display = 'block';

  } else {

    document.getElementById('error').innerText =
    'Invalid username or password';

  }
}

/* ACCORDION */

const acc = document.getElementsByClassName('accordion');

for(let i = 0; i < acc.length; i++){

  acc[i].addEventListener('click', function(){

    this.classList.toggle('active');

    const panel = this.nextElementSibling;

    if(panel.style.display === 'block'){

      panel.style.display = 'none';

    } else {

      panel.style.display = 'block';

    }

  });

}



