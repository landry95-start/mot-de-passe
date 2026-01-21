
//declaration des variables;

        var connect = document.getElementById('card-head');
        var connection = document.getElementById('connection');
        var connecter = document.getElementById('btn1');
        var inscrire = document.getElementById('btn2');
        var nom = document.getElementById('nom');
        var password = document.getElementById('password');
        var afficher = document.getElementById('check');
        var maj = /[A-Z]/;
        var compteur = 0;
        var type;

//Code pour afficher le mot de passe avec javascript;

        var check = document.getElementById("check");

        check.addEventListener('click',()=>{
            if(check.checked){
                password.setAttribute('type','text');
            }
            else{
                password.setAttribute('type','password');
            }
        })


//option pour faire apparaitre la fiche d'isncription avec javascript;

        connection.addEventListener('click',()=>{
            connect.classList.toggle('hide');
        })

        
//option pour faire apparaitre la fiche d'isncription avec jquery;

        /*$(document).ready(function(){
            $('#card-head').hide();
            $('#connection').click(function(){
                $('#card-head').toggle();
            })
        })*/
        

        
        inscrire.addEventListener('click',(e)=>{
            e.preventDefault();
            inscrire.style.borderColor='rgb(0, 195, 255)';
            connecter.style.borderColor='transparent';
        });

        //option du bouton se connecter;

        connecter.addEventListener('click',(e)=>{
            e.preventDefault();
            connecter.style.borderColor='rgb(0, 195, 255)';
            inscrire.style.borderColor='transparent';
        }); 
