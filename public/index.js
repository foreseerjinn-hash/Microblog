
const form = document
             .querySelector('#form1');


function callbackFunction(event) {
    let myFormData = new FormData(event.target);
    console.log(myFormData);
    const formDataObj = {};
    myFormData.forEach((value, key) => (formDataObj[key] = value));
    console.log(formDataObj);
};

form
.addEventListener('submit', 
                  function(e) 
                  {e.preventDefault();
                    callbackFunction(e)
                  },                                       
                   );

