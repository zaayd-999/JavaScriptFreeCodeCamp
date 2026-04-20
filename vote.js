let poll = new Map();

function addOption(option) {
  if(option=="") return "Option cannot be empty.";
  let op = poll.get(option);
  if(op) return `Option "${option}" already exists.`;
  poll.set(option, new Set());
  
  return `Option "${option}" added to the poll.`
}

function vote(option, voterId) {
  let op = poll.get(option);
  if(!op) return `Option "${option}" does not exist.`;
  if(op.has(voterId)) return `Voter ${voterId} has already voted for "${option}".`;
  op.add(voterId);
  poll.set(option,op);
  return `Voter ${voterId} voted for "${option}".`
}

function displayResults() {
  let text = "Poll Results:\n";
  for ( const [key,value] of poll) {
    text += `${key}: ${value.size} votes\n`;
  }
  text = text.trimEnd();
  return text;
}


addOption("Turkey");
addOption("Morocco");
addOption("Spain");


vote("Turkey", "traveler1");
vote("Turkey", "traveler2");
vote("Morocco", "traveler3");

console.log(displayResults());