export const site = {
 name:'Logu Home Services', cities:['Bengaluru','Mysuru','Chennai'], whatsapp:'', phone:'',
 accent:'#225bf5', scenes:[
 {src:'/f34c.webp',question:'Washer won’t drain?',task:'Checking the drain pump',x:26,y:65},
 {src:'/04e7.webp',question:'Fridge not cooling?',task:'Testing the cooling fan',x:29,y:40},
 {src:'/bc3a.webp',question:'Weak airflow?',task:'Servicing the AC filter',x:36,y:31}
 ],
 headline:['Any brand.','Fixed at home.'],
 intro:'We come to your home to repair washing machines, fridges, ACs, TVs and more, whatever the brand.',
 about:'We repair home appliances of every brand at your doorstep. Tell us what’s going wrong in everyday words. We’ll check availability in your neighbourhood and agree on a visit before anyone sets out.',
 pages:{'/':'Home','/services/':'Services','/about/':'About us','/contact/':'Contact'},
 services:[
 ['washing-machine','Washing machine','Water leaks, spin cycle problems and drainage issues','/0.webp'],
 ['refrigerator','Refrigerator','Poor cooling, frost buildup and unusual noises','/1.webp'],
 ['ac','Air conditioner','Weak airflow, water dripping and cooling problems','/2.webp'],
 ['tv','Television','Blank screens, distorted pictures and missing sound','/3.webp'],
 ['microwave','Microwave','Uneven heating, stuck turntables and keypad faults','/4.webp'],
 ['dishwasher','Dishwasher','Cloudy dishes, standing water and leaking seals','/5.webp']
 ].map(([slug,name,issues,image])=>({path:'/services/'+slug+'/',name,issues,image})),
 steps:[['Choose an appliance','Select what needs fixing and describe the problem.'],['Arrange a visit','Share your locality and preferred time on WhatsApp. Wait for confirmation.'],['Approve the repair','Review the diagnosis and cost before work begins.']],
 faq:[['What does a repair cost?','Costs depend on the fault and any parts required. Ask about the inspection fee before confirming a visit.'],['Can I request a specific time?','Yes. Include your preferred date and time in your request. Your appointment is confirmed only after you receive a reply.'],['What if my appliance isn’t listed?','Choose Other in the booking form and include the model and symptoms so we can check availability.']]
}
