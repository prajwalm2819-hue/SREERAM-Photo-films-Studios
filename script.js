(function(){'use strict';
  var form=document.getElementById('bookingForm');
  var feedback=document.getElementById('bookingFeedback');
  var date=document.querySelector('input[name="date"]');
  if(date){var today=new Date();date.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10)}
  if(!form)return;
  form.addEventListener('submit',function(event){
    if(!form.reportValidity()){event.preventDefault();return}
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
    var whatsappUrl='https://wa.me/919964613990?text='+encodeURIComponent(lines.join('\n'));
    var whatsappWindow=window.open(whatsappUrl,'_blank','noopener,noreferrer');
    if(whatsappWindow){whatsappWindow.opener=null}
    if(feedback){feedback.textContent='Your email enquiry is being submitted. WhatsApp is opening with your booking details—press Send there to message us. If WhatsApp did not open, use the WhatsApp button on this page.'}
  });
})();
