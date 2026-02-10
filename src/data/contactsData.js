export const contactsData = {
  admin: [
    {
      name: 'Admin User',
      email: 'admin@iit.edu',
      phone: '+91-9876543210',
      role: 'System Administrator',
      department: 'IT Support'
    }
  ],
  faculty: [
    {
      name: 'Yashoda Krishna',
      email: 'yashoda@iit.edu',
      phone: '+91-9876543211',
      role: 'Professor',
      department: 'Computer Science',
      subjects: ['Data Structures', 'Algorithms']
    },
    {
      name: 'Madhu Babu',
      email: 'madhu@iit.edu',
      phone: '+91-9876543212',
      role: 'Associate Professor',
      department: 'Electronics',
      subjects: ['Digital Electronics', 'Microprocessors']
    },
    {
      name: 'Lavanya',
      email: 'lavanya@iit.edu',
      phone: '+91-9876543213',
      role: 'Assistant Professor',
      department: 'Mechanical',
      subjects: ['Thermodynamics', 'Fluid Mechanics']
    }
  ],
  support: [
    {
      name: 'Student Support',
      email: 'support@iit.edu',
      phone: '+91-9876543214',
      role: 'Student Support',
      department: 'Student Affairs'
    },
    {
      name: 'Technical Support',
      email: 'tech@iit.edu',
      phone: '+91-9876543215',
      role: 'IT Support',
      department: 'IT Department'
    }
  ]
};

export const getContactsByCategory = (category) => {
  return contactsData[category] || [];
};

export const getAllContacts = () => {
  return contactsData;
};
