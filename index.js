      //This is to make checkbox is selected when user hits enter
         //And also to display the most fav fruit

    
      const myMango =  document.getElementById("myMango");
      const myBanana =  document.getElementById("myBanana");
      const myApple =  document.getElementById("myApple");
      const myCheckbox =  document.getElementById("myCheckbox");
      const mySubmit =  document.getElementById("mySubmit");
      const checkBtn =  document.getElementById("checkBtn");
      const resultBtn =  document.getElementById("resultBtn");

      mySubmit.onclick = function(){
        if(myCheckbox.checked){
            checkBtn.textContent = `Thanks! for willing to share this INFO`;
        }
        else{
            checkBtn.textContent = `Opps! you forgot check the ChechkBox`;
        }
        if(myMango.checked){
            resultBtn.textContent = `Wow! your fav fruit is Mango`;
        }
        else if(myBanana.checked){
            resultBtn.textContent = `Wow! your fav fruit is Banana`;
        }
        else if(myApple.checked){
            resultBtn.textContent = `Wow! your fav fruit is Apple`;
        }
        else{
            resultBtn.textContent = `I think you forgot to choose your Fruit`;
        }
      }