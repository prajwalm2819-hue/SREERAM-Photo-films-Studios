(function(){'use strict';
  var form=document.getElementById('bookingForm');
  var feedback=document.getElementById('bookingFeedback');
  var date=document.querySelector('input[name="date"]');
  var FORMSPREE_ENDPOINT='https://formspree.io/f/xpprwaaq';
  if(date){var today=new Date();date.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10)}
  if(!form)return;
  form.action=FORMSPREE_ENDPOINT;
  form.method='POST';
  form.removeAttribute('target');
  var oldTemplate=form.querySelector('[name="_template"]');if(oldTemplate)oldTemplate.remove();
  var oldCaptcha=form.querySelector('[name="_captcha"]');if(oldCaptcha)oldCaptcha.remove();
  form.addEventListener('submit',async function(event){
    event.preventDefault();
    if(!form.reportValidity())return;
    var data=new FormData(form);
    var lines=[
      'Hello SREERAM Photo Films Studios, I would like to enquire about a booking.',
      'Name: '+data.get('name'),
      'Phone: '+data.get('phone'),
      'Email: '+data.get('email'),
      'Service: '+data.get('service'),
      'Preferred date: '+(data.get('date')||'Not specified'),
      'Package: '+(data.get('package')||'Not specified'),
      'Location: '+(data.get('location')||'Not specified'),
      'Details: '+(data.get('message')||'Not specified')
    ];
    var whatsappWindow=window.open('https://wa.me/919964613990?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener,noreferrer');
    if(whatsappWindow)whatsappWindow.opener=null;
    var submitButton=form.querySelector('[type="submit"]');
    if(submitButton)submitButton.disabled=true;
    if(feedback)feedback.textContent='Sending your enquiry to the studio… WhatsApp is opening with your details; press Send there to message us.';
    try{
      var response=await fetch(FORMSPREE_ENDPOINT,{method:'POST',body:data,headers:{'Accept':'application/json'}});
      var result=await response.json().catch(function(){return {}});
      if(!response.ok)throw new Error(result.errors&&result.errors.length?result.errors.map(function(item){return item.message}).join(' '):'Could not submit the form.');
      if(feedback)feedback.textContent='Thanks! Your enquiry has been sent to the studio. Please press Send in WhatsApp too if you would like to message us there.';
      form.reset();
    }catch(error){
      if(feedback)feedback.textContent='We could not send your email enquiry. Please email shankarnari70@gmail.com or call/WhatsApp 9964613990.';
    }finally{if(submitButton)submitButton.disabled=false}
  });
})();
