@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
}

body{

    background:#e5e3db;
}

/* ================= NAVBAR ================= */

.custom-navbar{

    background:#818b75;
    padding:14px 0;
    border-radius:0 0 30px 30px;
    box-shadow:0 8px 20px rgba(0,0,0,0.15);
}

.navbar-brand{

    font-size:30px;
    font-weight:700;
    color:white !important;
}

.navbar-brand span{

    margin-left:6px;
    letter-spacing:1px;
}

.navbar-nav{

    align-items:center;
}

.nav-link{

    color:white !important;
    margin-left:15px;
    padding:10px 18px !important;
    border-radius:30px;
    transition:0.3s;
    font-weight:500;
}

.nav-link:hover{

    background:#b29c80;
    color:white !important;
}

.active{

    background:#a79280;
    color:white !important;
}

.contact-btn{

    background:white;
    color:#818b75 !important;
    border-radius:30px;
    font-weight:600;
}

.contact-btn:hover{

    background:#dbcbb7;
    color:#2f3a2e !important;
}