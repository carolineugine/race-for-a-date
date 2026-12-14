// User-supplied required preferences followed by fun icebreakers.
const profiles = {
  kiujoy: { name: 'Kiujoy', background: 'Asian American', questions: [
    ['Your ideal first-date energy?', ['Coffee and a long walk', 'Dinner and real conversation', 'Something spontaneous']],
    ['Your relationship with Strava?', ['If it’s not on Strava, did it happen?', 'Occasional kudos enthusiast', 'I’m here for the person, not the pace']],
    ['Post-race celebration of choice?', ['A huge brunch', 'A low-key drink', 'Food, couch, absolutely no stairs']],
    ['What’s your best first-message move?', ['A very specific question', 'A truly terrible joke', 'Let’s skip the small talk and get coffee']]
  ]},
  sam: { name: 'Sam', background: 'Korean American', questions: [
    ['Pick a first-date plot twist.', ['We find the best dessert in Chicago', 'A walk turns into a three-hour conversation', 'We get surprisingly competitive at mini golf']],
    ['Your race-day support style?', ['Loudest person at the finish line', 'Snacks and a thoughtful pep talk', 'I’ll be racing too']],
    ['A free Sunday looks like…', ['An early adventure', 'Slow coffee and a good meal', 'A plan that changes three times']],
    ['What’s your most underrated green flag?', ['Following through on plans', 'Being kind when nobody is watching', 'Making ordinary days fun']]
  ]}
};
let selected;
let stage = 'preferences';
let preferenceAnswers = [];
const quiz = document.querySelector('#quiz');
const form = document.querySelector('#quiz-form');
const result = document.querySelector('#result');
const notMatch = document.querySelector('#not-match');
const submit = form.querySelector('[type="submit"]');
function focusQuiz(){
  const closing=!notMatch.hidden;
  document.querySelector('#quiz-title').hidden=closing;
  document.querySelector('#quiz .draft').hidden=closing;
  quiz.setAttribute('aria-labelledby',closing?'not-match-title':'quiz-title');
  document.querySelector(closing?'#not-match-title':'#quiz-title').focus();quiz.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
function requiredQuestions(){return [['Are you a Christian (woman of God)?', ['Yes', 'No']], [`Are you ${profiles[selected].background}?`, ['Yes', 'No']]];}
function renderQuestions(questions, answers = []) {
  const container=document.querySelector('#questions');container.replaceChildren();
  questions.forEach(([question, options], index) => {
    const field=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=question;field.append(legend);
    options.forEach(answer=>{const label=document.createElement('label');label.className='option';const input=document.createElement('input');input.type='radio';input.name=`q${index}`;input.value=answer;input.required=true;input.checked=answers[index]===answer;label.append(input,document.createTextNode(answer));field.append(label);});container.append(field);
  });
}
function showPreferences(){
  stage='preferences';form.hidden=false;result.hidden=true;notMatch.hidden=true;
  document.querySelector('#quiz-person').textContent=`TEAM ${profiles[selected].name.toUpperCase()} / TWO NON-NEGOTIABLES`;
  submit.textContent='Continue';renderQuestions(requiredQuestions(),preferenceAnswers);focusQuiz();
}
const profileBios = {
  kiujoy: [
    'Coffee lover, traveler, and founder of @kapecoffee.co on the side. Alongside his full-time remote work, Kiujoy is building a coffee venture and making time to see the world.',
    'His love of travel has taken him all the way to a half marathon in Costa Rica. Next up: his first HYROX, because Sam wanted to sign up. Some friends make dinner plans; these two make race plans.',
    'Above all, Kiujoy loves the Lord with his life. His mission is to help the boys grow into men of God.'
  ],
  sam: [
    'Sam is an optometrist working in Dayton and living in Columbus. He’s a big Cleveland sports fan, loves the gym, and is currently in his baking phase.',
    'He signed up for the Chicago Marathon, ran only three times before race day, and still finished in under four hours. Yes, you read that right.',
    'He signed up for HYROX because it looked fun—and brought Kiujoy along for his first one. Apparently, a marathon wasn’t enough of a plot twist.'
  ]
};
const photoGalleries = {
  sam: [
    ['sam-running.jpg', 'Sam running in a road race', 'On the run'],
    ['sam-city.jpg', 'Sam standing on a city street with a bridge behind him', 'Around the city'],
    ['sam-coffee.jpg', 'Sam at a coffee shop', 'Coffee break']
  ],
  kiujoy: [
    ['kiujoy-winter.jpg', 'Kiujoy laughing outdoors in a winter coat', 'Winter days'],
    ['kiujoy-coast.jpg', 'Kiujoy walking along a rocky shore', 'By the water'],
    ['kiujoy-coffee.jpg', 'Kiujoy outside a coffee shop', 'Coffee stop']
  ]
};
const profileView = document.querySelector('#get-to-know');
const landingSections = [...document.querySelectorAll('.hero,.ticker,.lineup,.how')];
function showProfile(){
  quiz.hidden=true;profileView.hidden=false;
  landingSections.forEach(section=>section.hidden=true);
  document.querySelector('#profile-title').focus();window.scrollTo(0,0);
}
document.querySelectorAll('.meet').forEach(button=>button.addEventListener('click',()=>{
  if(sending)return;
  selected=button.dataset.person;
  const person=profiles[selected];
  document.querySelector('#profile-title').textContent=`${person.name} (${selected==='sam'?'30':'29'})`;
  const photo=document.querySelector('#profile-photo');photo.src=`assets/${selected}.jpg`;photo.alt=`${person.name} smiling at a celebration`;
  const about=document.querySelector('#profile-about');about.replaceChildren();
  profileBios[selected].forEach(copy=>{const paragraph=document.createElement('p');paragraph.textContent=copy;about.append(paragraph);});
  const gallery=document.querySelector('#profile-gallery');gallery.replaceChildren();
  photoGalleries[selected].forEach(([file,alt,caption])=>{
    const figure=document.createElement('figure');const image=document.createElement('img');
    image.src=`assets/${file}`;image.alt=alt;image.loading='lazy';image.width=1120;image.height=1400;
    const text=document.createElement('figcaption');text.textContent=caption;figure.append(image,text);gallery.append(figure);
  });
  const links=document.querySelector('#profile-links');links.replaceChildren(...[...button.closest('.profile').querySelectorAll('.socials a')].map(link=>link.cloneNode(true)));
  if(selected==='kiujoy'){const coffee=document.createElement('a');coffee.href='https://www.instagram.com/kapecoffee.co/';coffee.target='_blank';coffee.rel='noopener noreferrer';coffee.textContent='@kapecoffee.co';links.append(coffee);}
  document.querySelector('#begin-quiz').textContent=`Take ${person.name}’s quiz`;
  showProfile();
}));
document.querySelector('#back-lineup').addEventListener('click',()=>{
  profileView.hidden=true;quiz.hidden=true;landingSections.forEach(section=>section.hidden=false);
  document.querySelector(`.meet[data-person="${selected}"]`).focus();
});
document.querySelector('#begin-quiz').addEventListener('click',()=>{
  if(sending)return;
  preferenceAnswers=[];form.reset();profileView.hidden=true;quiz.hidden=false;resetSubmission();
  document.querySelector('#message').value='';document.querySelector('#copy-status').textContent='';showPreferences();
});
form.addEventListener('submit',event=>{
  event.preventDefault();const person=profiles[selected];const data=new FormData(form);
  if(stage==='preferences'){
    preferenceAnswers=[data.get('q0'),data.get('q1')];
    if(!preferenceAnswers.every(answer=>answer==='Yes')){form.hidden=true;notMatch.hidden=false;focusQuiz();return;}
    stage='icebreakers';renderQuestions(person.questions);
    document.querySelector('#quiz-person').textContent=`TEAM ${person.name.toUpperCase()} / FOUR FUN QUESTIONS`;
    submit.textContent='See my race-day intro';focusQuiz();return;
  }
  document.querySelector('#message').value=`Hi ${person.name}! I found your race-day quiz. Here’s a little about me:\n\n`+[...requiredQuestions().map(([q],i)=>`${q}\n${preferenceAnswers[i]}`),...person.questions.map(([q],i)=>`${q}\n${data.get(`q${i}`)}`)].join('\n\n')+'\n\nWant to grab a coffee after the finish line?';
  form.hidden=true;result.hidden=false;configureSubmission();focusQuiz();
});
document.querySelector('#edit-preferences').addEventListener('click',showPreferences);
document.querySelector('#retry').addEventListener('click',()=>{if(sending)return;resetSubmission();form.hidden=false;result.hidden=true;focusQuiz();});
document.querySelector('#close').addEventListener('click',()=>{if(sending)return;showProfile();});
document.querySelector('#copy').addEventListener('click',async()=>{const message=document.querySelector('#message');try{await navigator.clipboard.writeText(message.value);document.querySelector('#copy-status').textContent='Copied! Nothing has been sent.';}catch{message.focus();message.select();document.querySelector('#copy-status').textContent='Select and copy the introduction above.';}});

let sending = false;
let submissionId = '';
let submissionTimer;
const contactForm = document.querySelector('#contact-form');
const sendButton = document.querySelector('#send-intro');
const sendStatus = document.querySelector('#send-status');
function configured(){return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(window.SUBMISSION_URL || '');}
function configureSubmission(){
  document.querySelector('#consent-text').textContent=`I agree to share these details with ${profiles[selected].name} and the site organizer so they can contact me.`;
  sendButton.disabled=!configured();sendButton.textContent=configured()?`Send to ${profiles[selected].name}`:'Submissions opening soon';
}
function resetSubmission(){
  contactForm.reset();submissionId='';clearTimeout(submissionTimer);
  contactForm.querySelectorAll('input,textarea').forEach(el=>el.disabled=false);
  sendStatus.textContent=configured()?'Review your answers, then send your introduction.':'The submission connection is being set up. Nothing has been sent.';
}
contactForm.addEventListener('submit',event=>{
  event.preventDefault();if(sending || !configured())return;
  if(location.origin==='null'){sendStatus.textContent='Please open the website through its web address to submit.';return;}
  submissionId ||= crypto.randomUUID();sending=true;sendButton.disabled=true;sendStatus.textContent='Sending your introduction…';
  contactForm.querySelectorAll('input,textarea').forEach(el=>el.disabled=false);
  const values=Object.fromEntries(new FormData(contactForm));
  Object.assign(values,{person:selected,christian:preferenceAnswers[0],background:preferenceAnswers[1],answers:document.querySelector('#message').value,requestId:submissionId,origin:location.origin});
  const post=document.createElement('form');post.method='POST';post.action=window.SUBMISSION_URL;post.target='submission-target';post.hidden=true;
  for(const [name,value] of Object.entries(values)){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;post.append(input);}
  document.body.append(post);post.submit();post.remove();
  contactForm.querySelectorAll('input,textarea').forEach(el=>el.disabled=true);
  submissionTimer=setTimeout(()=>{sending=false;sendButton.disabled=false;sendButton.textContent='Retry confirmation';sendStatus.textContent='We could not confirm delivery. Your answers are still here. Retry safely without creating a duplicate.';},30000);
});
window.addEventListener('message',event=>{
  if(!/^https:\/\/([a-z0-9-]+[.-])?script\.googleusercontent\.com$/.test(event.origin) && event.origin!=='https://script.google.com')return;
  const data=event.data;if(!data || data.type!=='race-submission' || data.requestId!==submissionId)return;
  clearTimeout(submissionTimer);sending=false;
  if(data.ok===true){sendButton.disabled=true;sendButton.textContent='Introduction sent';sendStatus.textContent=`Saved for ${profiles[selected].name}! Thanks for making the first move.`;}
  else{sendButton.disabled=false;contactForm.querySelectorAll('input,textarea').forEach(el=>el.disabled=false);sendStatus.textContent='Your introduction could not be saved. Please check your details and try again.';}
});
