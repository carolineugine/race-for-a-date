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
function focusQuiz(){document.querySelector('#quiz-title').focus();quiz.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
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
document.querySelectorAll('.start').forEach(button=>button.addEventListener('click',()=>{
  selected=button.dataset.person;preferenceAnswers=[];form.reset();quiz.hidden=false;
  document.querySelector('#message').value='';document.querySelector('#copy-status').textContent='';showPreferences();
}));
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
  form.hidden=true;result.hidden=false;focusQuiz();
});
document.querySelector('#edit-preferences').addEventListener('click',showPreferences);
document.querySelector('#retry').addEventListener('click',()=>{form.hidden=false;result.hidden=true;focusQuiz();});
document.querySelector('#close').addEventListener('click',()=>{quiz.hidden=true;document.querySelector(`[data-person="${selected}"]`).focus();});
document.querySelector('#copy').addEventListener('click',async()=>{const message=document.querySelector('#message');try{await navigator.clipboard.writeText(message.value);document.querySelector('#copy-status').textContent='Copied! Nothing has been sent.';}catch{message.focus();message.select();document.querySelector('#copy-status').textContent='Select and copy the introduction above.';}});
