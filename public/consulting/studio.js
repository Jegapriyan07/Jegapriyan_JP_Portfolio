const cases=[
 ['Lead intake','New website enquiry','A design studio needs a website by May. The enquiry is logged in the CRM and assigned to Priya.','Hi Asha, thanks for sharing the May deadline. Could we discuss your page count and launch date on Thursday?','Approve draft','Reply approved in this simulation. Priya now has a follow-up reminder for Thursday.'],
 ['Client onboarding','Missing project owner','The intake form has a signed agreement but no project owner. The assistant has paused the welcome email.','Assign this account to Ravi and ask him to confirm the project timeline before the welcome email goes out.','Assign Ravi','Ravi owns the sample account. The welcome email is waiting for his timeline check.'],
 ['Weekly reporting','One figure needs review','The reporting agent found 24 leads in the CRM and 26 in the ad platform. It flagged the discrepancy before sharing the weekly report.','Two leads appear twice in the ad export. Use 24 unique leads for this week’s report?','Confirm 24 leads','The sample report now lists 24 unique leads and records the two duplicates for review.'],
 ['Document automation','Invoice needs approval','The assistant extracted an invoice number, date and line items. The total differs from the purchase order.','Pause the entry and ask the finance owner to check the difference.','Flag for review','Sample invoice flagged. No actual payment or records changed.']
];
const el=q=>document.querySelector(q),tabs=[...document.querySelectorAll('#options button')];
let selected=0;
function show(i,done=false){
 selected=i;
 tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 const [type,title,context,draft,action,result]=cases[i];
 el('#case').innerHTML='<small>'+type+' / '+(done?'Updated':'Needs review')+'</small><h3>'+title+'</h3>'+(done?result:context+'<p>'+draft+'</p>')+'<button class="btn" type="button">'+(done?'Try next example':action)+'</button>';
 el('#case button').onclick=()=>{show(done?(i+1)%cases.length:i,!done);el('#case button').focus({preventScroll:true})}
}
tabs.forEach((b,i)=>b.onclick=()=>show(i));el('#reset').onclick=()=>show(selected);show(0);

const form=el('#intake'), nameInput=el('#name'), contactInput=el('#contact'), currentInput=el('#current'), briefInput=el('#brief-text');
function validContact(value){
 const s=value.trim(),digits=s.replace(/[^0-9]/g,'');
 return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) || (/^\+?[0-9 ()-]+$/.test(s)&&digits.length>=7&&digits.length<=15);
}
function clearDraft(){el('#brief').hidden=true;el('#copy-status').textContent=''}
nameInput.addEventListener('input',()=>nameInput.setCustomValidity(''));
contactInput.addEventListener('input',()=>contactInput.setCustomValidity(''));
currentInput.addEventListener('input',()=>currentInput.setCustomValidity(''));
for(const input of [nameInput,contactInput,currentInput,el('#org')])input.addEventListener('input',clearDraft);
function updateLinks(){
 const brief=briefInput.value.trim();
 el('#mail').href='mailto:jegapriyan2006@gmail.com?subject='+encodeURIComponent('Automation project enquiry')+'&body='+encodeURIComponent(brief);
 el('#wa').href='https://wa.me/919360260470?text='+encodeURIComponent(brief);
}
form.addEventListener('submit',e=>{
 e.preventDefault();
 nameInput.setCustomValidity(nameInput.value.trim()?'':'Please enter your name.');
 contactInput.setCustomValidity(validContact(contactInput.value)?'':'Enter a valid email address or phone number with country code.');
 currentInput.setCustomValidity(currentInput.value.trim()?'':'Tell me briefly what you would like to automate.');
 if(!form.reportValidity())return;
 const company=el('#org').value.trim();
 briefInput.value='Hi Jegapriyan, I’d like to discuss an automation project.\n\nName: '+nameInput.value.trim()+'\nContact: '+contactInput.value.trim()+(company?'\nBusiness: '+company:'')+'\n\nWhat I want to automate:\n'+currentInput.value.trim()+'\n\nCould we discuss the next steps?';
 updateLinks();el('#brief').hidden=false;el('#copy-status').textContent='';briefInput.focus({preventScroll:true});el('#brief').scrollIntoView({block:'nearest'});
});
briefInput.addEventListener('input',updateLinks);
el('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(briefInput.value);el('#copy-status').textContent='Enquiry copied. Paste it into an email or message to send.'}catch{briefInput.focus();briefInput.select();el('#copy-status').textContent='Copy the selected text and paste it into your messaging app.'}};
