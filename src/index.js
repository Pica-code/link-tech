// Link-Tech - Main Entry Point

class LinkTechPlatform {
  constructor() {
    this.users = [];
    this.connections = [];
    this.opportunities = [];
    console.log('🔗 Link-Tech Platform initialized');
  }

  addUser(user) {
    this.users.push(user);
    console.log(`User registered: ${user.name}`);
  }

  createConnection(userId1, userId2) {
    this.connections.push({ userId1, userId2, createdAt: new Date() });
    console.log(`Connection created between ${userId1} and ${userId2}`);
  }

  postOpportunity(opportunity) {
    this.opportunities.push(opportunity);
    console.log(`Opportunity posted: ${opportunity.title}`);
  }

  getUsers() {
    return this.users;
  }

  getConnections(userId) {
    return this.connections.filter(
      conn => conn.userId1 === userId || conn.userId2 === userId
    );
  }

  getOpportunities() {
    return this.opportunities;
  }
}

// Initialize platform
const platform = new LinkTechPlatform();

// Sample data
platform.addUser({
  id: '1',
  name: 'Alice Johnson',
  role: 'Full Stack Developer',
  skills: ['JavaScript', 'React', 'Node.js'],
  location: 'San Francisco, CA'
});

platform.addUser({
  id: '2',
  name: 'Bob Smith',
  role: 'DevOps Engineer',
  skills: ['Docker', 'Kubernetes', 'AWS'],
  location: 'New York, NY'
});

platform.createConnection('1', '2');

platform.postOpportunity({
  id: '1',
  title: 'Senior React Developer',
  company: 'Tech Startup Inc',
  type: 'Full-time',
  location: 'Remote',
  salary: '$120k - $150k'
});

console.log('Active users:', platform.getUsers().length);
console.log('Total connections:', platform.connections.length);
console.log('Available opportunities:', platform.getOpportunities().length);

module.exports = LinkTechPlatform;
