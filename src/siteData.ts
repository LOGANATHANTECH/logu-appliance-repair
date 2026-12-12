export const site = {
 name:'Logu Home Services', cities:['Bengaluru','Mysuru','Chennai'], whatsapp:'', phone:'',
 accent:'#225bf5', scenes:[
 {src:'/f34c.webp',question:'Washer won’t drain?',task:'Checking the drain pump',x:26,y:65},
 {src:'/04e7.webp',question:'Fridge not cooling?',task:'Testing the cooling fan',x:29,y:40},
 {src:'/bc3a.webp',question:'Weak airflow?',task:'Servicing the AC filter',x:36,y:31}
 ],
 headline:['Any brand.','Fixed at home.'],
 intro:'We repair washers, fridges, ACs, TVs and more at your doorstep.',
 pageImages:{
  about:{src:'/about-team.webp',task:'A homeowner speaks with a technician while two others inspect her dishwasher and its filter'},
  contact:{src:'/contact-support.webp',task:'Service coordinator taking notes during a customer call'}
 },
 about:'We come to you for appliance repairs, whatever the brand. Tell us what’s wrong and we’ll arrange a visit that suits you.',
 pages:{'/':'Home','/services/':'Services','/about/':'About us','/contact/':'Contact'},
 services:[
 ['washing-machine','Washing machine','Water leaks, spin cycle problems and drainage issues','/0.webp'],
 ['refrigerator','Refrigerator','Poor cooling, frost buildup and unusual noises','/1.webp'],
 ['ac','Air conditioner','Weak airflow, water dripping and cooling problems','/2.webp'],
 ['tv','Television','Blank screens, distorted pictures and missing sound','/3.webp'],
 ['microwave','Microwave','Uneven heating, stuck turntables and keypad faults','/4.webp'],
 ['dishwasher','Dishwasher','Cloudy dishes, standing water and leaking seals','/5.webp']
 ].map(([slug,name,issues,image])=>({path:'/services/'+slug+'/',name,issues,image})),
 steps:[['Choose an appliance','Select what needs fixing and describe the problem.'],['Arrange a visit','Send your area and preferred time. We’ll confirm by WhatsApp.'],['Approve the repair','Review the diagnosis and cost before work begins.']],
 faq:[['What does a repair cost?','The price depends on parts and labour. Ask about inspection fees before booking.'],['Can I request a specific time?','Yes. Suggest a date and time, then wait for our confirmation.'],['What if my appliance isn’t listed?','Choose Other and tell us the model and what’s wrong.']]
}
