// See Beauty mode categories (new file; does not touch apa.js).
// Apa Ndipati data comes from apa.js (apaPlaces).
// Famous Faces and Soccer Seasons use the same photo+choices game engine.

const FAMOUS_FACES = [
  // Malawian icons
  { id: 'hastings-banda', name: 'Hastings Kamuzu Banda', town: 'Malawi', area: 'Malawi', photo: 'assets/faces/hastings-banda.jpg', fact: 'Malawi\'s first president, who led the country to independence in 1964.', decoys: ['Bakili Muluzi · Malawi', 'Bingu wa Mutharika · Malawi', 'Jomo Kenyatta · Kenya', 'Kenneth Kaunda · Zambia'] },
  { id: 'dunduzu-chisiza', name: 'Dunduzu Chisiza', town: 'Malawi', area: 'Malawi', photo: 'assets/faces/dunduzu-chisiza.jpg', fact: 'Malawian nationalist and economist who served as secretary-general of the Malawi Congress Party before his death in 1962.', decoys: ['John Chilembwe · Malawi', 'Kanyama Chiume · Malawi', 'Orton Chirwa · Malawi', 'Henry Chipembere · Malawi'] },
  { id: 'john-chilembwe', name: 'John Chilembwe', town: 'Malawi', area: 'Malawi', photo: 'assets/faces/john-chilembwe.jpg', fact: 'Led the 1915 uprising against colonial rule and is honoured on Malawi\'s currency.', decoys: ['Hastings Kamuzu Banda · Malawi', 'Jomo Kenyatta · Kenya', 'Nelson Mandela · South Africa', 'Kwame Nkrumah · Ghana'] },
  { id: 'joyce-banda', name: 'Joyce Banda', town: 'Malawi', area: 'Malawi', photo: 'assets/faces/joyce-banda.jpg', fact: 'Became Malawi\'s first female president in 2012.', decoys: ['Ellen Johnson Sirleaf · Liberia', 'Winnie Madikizela-Mandela · South Africa', 'Graça Machel · Mozambique', 'Chimamanda Ngozi Adichie · Nigeria'] },
  { id: 'lazarus-chakwera', name: 'Lazarus Chakwera', town: 'Malawi', area: 'Malawi', photo: 'assets/faces/lazarus-chakwera.jpg', fact: 'Elected President of Malawi in 2020.', decoys: ['Saulos Chilima · Malawi', 'Peter Mutharika · Malawi', 'Hakainde Hichilema · Zambia', 'Cyril Ramaphosa · South Africa'] },
  { id: 'william-kamkwamba', name: 'William Kamkwamba', town: 'Malawi', area: 'Malawi', photo: 'assets/faces/william-kamkwamba.jpg', fact: 'Built a windmill from scrap in Wimbe and inspired The Boy Who Harnessed the Wind.', decoys: ['Micheal Gwengwe · Malawi', 'Ernest Misheck Chirwa · Malawi', 'Trevor Noah · South Africa', 'Fred Swaniker · Ghana'] },
  // World renowned historical faces
  { id: 'nelson-mandela', name: 'Nelson Mandela', town: 'South Africa', area: 'World', photo: 'assets/faces/nelson-mandela.jpg', fact: 'Anti-apartheid leader who became South Africa\'s first Black president in 1994.', decoys: ['Desmond Tutu · South Africa', 'Martin Luther King Jr. · United States', 'Kofi Annan · Ghana', 'Julius Nyerere · Tanzania'] },
  { id: 'martin-luther-king-jr', name: 'Martin Luther King Jr.', town: 'United States', area: 'World', photo: 'assets/faces/martin-luther-king-jr.jpg', fact: 'Civil rights leader known for the 1963 \"I Have a Dream\" speech.', decoys: ['Malcolm X · United States', 'Barack Obama · United States', 'Nelson Mandela · South Africa', 'Jesse Jackson · United States'] },
  { id: 'queen-elizabeth-ii', name: 'Queen Elizabeth II', town: 'United Kingdom', area: 'World', photo: 'assets/faces/queen-elizabeth-ii.jpg', fact: 'Reigned as Queen of the United Kingdom from 1952 to 2022.', decoys: ['Queen Victoria · United Kingdom', 'Princess Diana · United Kingdom', 'Margaret Thatcher · United Kingdom', 'Queen Elizabeth I · United Kingdom'] },
  { id: 'mahatma-gandhi', name: 'Mahatma Gandhi', town: 'India', area: 'World', photo: 'assets/faces/mahatma-gandhi.jpg', fact: 'Led India\'s non-violent independence movement against British rule.', decoys: ['Jawaharlal Nehru · India', 'Muhammad Ali Jinnah · Pakistan', 'Dalai Lama · Tibet', 'Mother Teresa · Albania/India'] },
  { id: 'mother-teresa', name: 'Mother Teresa', town: 'India', area: 'World', photo: 'assets/faces/mother-teresa.jpg', fact: 'Catholic nun known for her work with the poor in Kolkata.', decoys: ['Princess Diana · United Kingdom', 'Mahatma Gandhi · India', 'Florence Nightingale · United Kingdom', 'Rosa Parks · United States'] },
  { id: 'albert-einstein', name: 'Albert Einstein', town: 'Germany', area: 'World', photo: 'assets/faces/albert-einstein.jpg', fact: 'Physicist who developed the theory of relativity.', decoys: ['Isaac Newton · United Kingdom', 'Nikola Tesla · Serbia', 'Thomas Edison · United States', 'Stephen Hawking · United Kingdom'] }
];

const SOCCER_SEASONS = [
  // Each entry shows a player in a famous jersey and asks for the season.
  { id: 'man-utd-1998-99', name: '1998-99 season', town: 'Manchester United', area: 'England', photo: 'assets/jerseys/man-utd-1998-99.jpg', fact: 'Manchester United won the treble in 1998-99.', decoys: ['1999-2000 season · Manchester United', '2007-08 season · Manchester United', '1997-98 season · Arsenal', '2002-03 season · Manchester United'] },
  { id: 'arsenal-2003-04', name: '2003-04 season', town: 'Arsenal', area: 'England', photo: 'assets/jerseys/arsenal-2003-04.jpg', fact: 'Arsenal went unbeaten in the Premier League as The Invincibles.', decoys: ['2001-02 season · Arsenal', '2005-06 season · Arsenal', '2003-04 season · Chelsea', '1998-99 season · Manchester United'] },
  { id: 'real-madrid-2016-17', name: '2016-17 season', town: 'Real Madrid', area: 'Spain', photo: 'assets/jerseys/real-madrid-2016-17.jpg', fact: 'Real Madrid won La Liga and the Champions League in 2016-17.', decoys: ['2013-14 season · Real Madrid', '2011-12 season · Real Madrid', '2014-15 season · Barcelona', '2017-18 season · Real Madrid'] },
  { id: 'barcelona-2010-11', name: '2010-11 season', town: 'Barcelona', area: 'Spain', photo: 'assets/jerseys/barcelona-2010-11.jpg', fact: 'Barcelona won the Champions League at Wembley in 2010-11.', decoys: ['2008-09 season · Barcelona', '2014-15 season · Barcelona', '2009-10 season · Barcelona', '2011-12 season · Real Madrid'] },
  { id: 'chelsea-2011-12', name: '2011-12 season', town: 'Chelsea', area: 'England', photo: 'assets/jerseys/chelsea-2011-12.jpg', fact: 'Chelsea won their first UEFA Champions League in 2012.', decoys: ['2014-15 season · Chelsea', '2009-10 season · Chelsea', '2012-13 season · Bayern Munich', '2007-08 season · Manchester United'] },
  { id: 'milan-2006-07', name: '2006-07 season', town: 'AC Milan', area: 'Italy', photo: 'assets/jerseys/milan-2006-07.jpg', fact: 'AC Milan won the Champions League in Athens in 2007.', decoys: ['2004-05 season · AC Milan', '2002-03 season · AC Milan', '2005-06 season · Juventus', '2009-10 season · Inter Milan'] },
  { id: 'bayern-2012-13', name: '2012-13 season', town: 'Bayern Munich', area: 'Germany', photo: 'assets/jerseys/bayern-2012-13.jpg', fact: 'Bayern Munich won the treble in 2012-13.', decoys: ['2019-20 season · Bayern Munich', '2013-14 season · Bayern Munich', '2010-11 season · Borussia Dortmund', '2011-12 season · Chelsea'] },
  { id: 'liverpool-2018-19', name: '2018-19 season', town: 'Liverpool', area: 'England', photo: 'assets/jerseys/liverpool-2018-19.jpg', fact: 'Liverpool won the Champions League in Madrid in 2019.', decoys: ['2019-20 season · Liverpool', '2004-05 season · Liverpool', '2017-18 season · Real Madrid', '2021-22 season · Liverpool'] },
  { id: 'inter-2009-10', name: '2009-10 season', town: 'Inter Milan', area: 'Italy', photo: 'assets/jerseys/inter-2009-10.jpg', fact: 'Inter Milan won the treble under José Mourinho in 2009-10.', decoys: ['2008-09 season · Inter Milan', '2006-07 season · AC Milan', '2010-11 season · Barcelona', '2009-10 season · Bayern Munich'] },
  { id: 'man-city-2022-23', name: '2022-23 season', town: 'Manchester City', area: 'England', photo: 'assets/jerseys/man-city-2022-23.jpg', fact: 'Manchester City won the treble in 2022-23.', decoys: ['2020-21 season · Manchester City', '2023-24 season · Manchester City', '2022-23 season · Arsenal', '2018-19 season · Manchester City'] },
  { id: 'juventus-2017-18', name: '2017-18 season', town: 'Juventus', area: 'Italy', photo: 'assets/jerseys/juventus-2017-18.jpg', fact: 'Juventus won Serie A and the Coppa Italia in 2017-18.', decoys: ['2016-17 season · Juventus', '2018-19 season · Juventus', '2017-18 season · Napoli', '2014-15 season · Juventus'] },
  { id: 'psg-2020-21', name: '2020-21 season', town: 'Paris Saint-Germain', area: 'France', photo: 'assets/jerseys/psg-2020-21-mbappe.jpg', fact: 'PSG won the Coupe de France and reached the Champions League semi-finals in 2020-21.', decoys: ['2019-20 season · Paris Saint-Germain', '2018-19 season · Paris Saint-Germain', '2021-22 season · Paris Saint-Germain', '2020-21 season · Bayern Munich'] }
];

function getSeeBeautyCategories() {
  const cats = {};
  // Keep the original Apa Ndipati places as a subcategory.
  if (typeof apaPlaces !== 'undefined' && Array.isArray(apaPlaces)) {
    cats['Apa Ndipati'] = apaPlaces;
  }
  cats['Famous Faces'] = FAMOUS_FACES;
  cats['Soccer Seasons'] = SOCCER_SEASONS;
  return cats;
}
