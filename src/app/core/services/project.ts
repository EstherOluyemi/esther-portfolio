import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class ProjectService {
    projects = [
        {
            id: 1,
            title: 'Digital Hymn Book',
            description: 'A digital platform for browsing hymns, exploring categories and managing favourite hymns.',
            technology: 'Angular',
            githubUrl: 'https://github.com/EstherOluyemi/digital-hymn-book',
            liveUrl: 'https://digital-hymn-book.vercel.app/',
            imageUrl: '/assets/images/hymnbook-ss.jpg',
        },
        {
            id: 2,
            title: 'Accessible Peer-to-Peer Learning System',
            description: 'A peer-to-peer learning platform designed to support collaborative learning and knowledge sharing.',
            technology: 'React',
            githubUrl: 'https://github.com/EstherOluyemi/Peer-Learning-system',
            liveUrl: 'https://peer-learning-system.vercel.app/',
            imageUrl: '/assets/images/p2p-ss.jpg',
        },
        {
            id: 3,
            title: 'Personal Portfolio',
            description: 'A personal portfolio showcasing my frontend development skills and projects.',
            technology: 'Angular',
            githubUrl: 'https://github.com/EstherOluyemi/esther-portfolio',
            liveUrl: 'https://esther-portfolio-tan-six.vercel.app/',
            imageUrl: '/assets/images/portfolio-ss.jpg',
        },
        {
            id: 4,
            title: 'SIDD Pricing Calculator',
            description: 'A live fee calculator that allows you to pick a plan, enter the transaction amount and count, add VAT, and see the monthly cost.',
            technology: 'Angular',
            githubUrl: 'https://github.com/EstherOluyemi/sidd-pricing-calculator',
            liveUrl: 'https://sidd-pricing-calculator.vercel.app/',
            imageUrl: '/assets/images/pricing-calc.png',
        },
        {
            id: 5,
            title: 'Securepay Landing Page',
            description: 'A modern landing page for Securepay, showcasing their payment solutions and services.',
            technology: 'Angular',
            githubUrl: 'https://github.com/EstherOluyemi/sidd-securepay',
            liveUrl: 'https://sidd-securepay.vercel.app/',
            imageUrl: '/assets/images/securepay-page.png',
        },
        {
            id: 6,
            title: 'SIDD referral form',
            description: 'A multi-step business referral platform that allows users to submit business referrals through a structured, validated form.',
            technology: 'Angular',
            githubUrl: 'https://github.com/EstherOluyemi/sidd-referral-form',
            liveUrl: 'https://sidd-referral-form-3owc.vercel.app/',
            imageUrl: '/assets/images/referly.png',
        },

    ];
}