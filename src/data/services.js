import {
  Cloud, Code, Database, Globe, GraduationCap, HardDrive, Headset, Mail,
  Monitor, Network, ShieldCheck, ShoppingCart, Smartphone, Wrench,
} from 'lucide-react';
import { cables, code } from './photos';

// The one place that lists what MASEA offers. The menus, footer, home page and
// service pages all read from here.
export const services = [
  {
    path: '/services/software-web',
    name: 'Software & Web Development',
    photo: code,
    position: '60% 50%',
    summary: 'Websites, business software and mobile apps built around how you work.',
    intro:
      'We design and build websites, business software and mobile apps. We start with what you need to get done, agree the scope with you, and support what we build after it goes live.',
    cta: 'Need a website or business software?',
    items: [
      { icon: Globe, title: 'Website Design & Development', description: 'Company websites that load quickly, work well on phones and are easy for your customers to use.' },
      { icon: Code, title: 'Custom Business Software', description: 'Software built for your own processes, replacing spreadsheets, paper forms and repeated manual work.' },
      { icon: Smartphone, title: 'Mobile Apps', description: 'Android and iPhone apps for your customers or your staff.' },
      { icon: ShoppingCart, title: 'Online Stores', description: 'Online shops with product listings, orders and online payments.' },
      { icon: Database, title: 'Databases & Integration', description: 'Well-organised business data, and connections between the systems you already use.' },
      { icon: Wrench, title: 'Maintenance & Updates', description: 'Fixes, security updates and improvements for existing websites and software.' },
    ],
  },
  {
    path: '/services/it-support',
    name: 'IT Support & Networking',
    photo: cables,
    position: '50% 20%',
    summary: 'Networks, computers, cloud services and security, set up and looked after.',
    intro:
      'We set up and look after the technology your organisation runs on, from office networks and computers to email, cloud services and backups.',
    cta: 'Need IT support or a new network?',
    items: [
      { icon: Headset, title: 'IT Support', description: 'Help for your staff when something stops working, on site or remotely.' },
      { icon: Network, title: 'Network Setup', description: 'Wired and Wi-Fi networks for offices, planned, installed and maintained.' },
      { icon: ShieldCheck, title: 'Cybersecurity', description: 'Security checks, access controls and protection against viruses and common attacks.' },
      { icon: Cloud, title: 'Cloud Services', description: 'Moving files and systems to the cloud, and managing them once they are there.' },
      { icon: Mail, title: 'Business Email', description: 'Email addresses on your own domain, with shared calendars and file storage.' },
      { icon: HardDrive, title: 'Backup & Recovery', description: 'Regular backups of important data, and a clear plan for getting it back.' },
      { icon: Monitor, title: 'Computers & Equipment', description: 'Advice on what to buy, plus supply, setup and repair of computers and office equipment.' },
      { icon: GraduationCap, title: 'IT Training', description: 'Practical training so your staff can use their tools with confidence.' },
    ],
  },
];
