import { User, UserRole, Paper, PaperStatus, Payment, Review } from '../types';
import { sendEmail } from '../utils/emailService';

// --- MOCK DATA ---

export let mockUsers: User[] = [
  { id: 'user-1', name: 'Dr. Alice Author', email: 'alice@example.com', role: UserRole.AUTHOR, avatar: 'https://i.pravatar.cc/150?u=user-1' },
  { id: 'user-2', name: 'Dr. Bob Reviewer', email: 'bob@example.com', role: UserRole.REVIEWER, avatar: 'https://i.pravatar.cc/150?u=user-2' },
  { id: 'user-3', name: 'Dr. Charlie Publisher', email: 'charlie@example.com', role: UserRole.PUBLISHER, avatar: 'https://i.pravatar.cc/150?u=user-3' },
  { id: 'user-4', name: 'Dr. Diana Admin', email: 'diana@example.com', role: UserRole.ADMIN, avatar: 'https://i.pravatar.cc/150?u=user-4' },
  { id: 'user-5', name: 'Dr. Eve Reviewer', email: 'eve@example.com', role: UserRole.REVIEWER, avatar: 'https://i.pravatar.cc/150?u=user-5' },
  { id: 'user-6', name: 'Dr. Frank Author', email: 'frank@example.com', role: UserRole.AUTHOR, avatar: 'https://i.pravatar.cc/150?u=user-6' },
];

let mockPapers: Paper[] = [
  { id: 'paper-1', title: 'The Future of Quantum Computing', abstract: 'This paper explores the potential breakthroughs in quantum computing over the next decade.', authorId: 'user-1', authorName: 'Dr. Alice Author', submittedAt: new Date('2023-10-01').toISOString(), status: PaperStatus.PUBLISHED, keywords: ['quantum', 'computing', 'future'], reviewerIds: ['user-2'], doi: '10.1234/scholarly.2023.001' },
  { id: 'paper-2', title: 'AI in Modern Medicine', abstract: 'A comprehensive review of the application of artificial intelligence in diagnostics and treatment.', authorId: 'user-1', authorName: 'Dr. Alice Author', submittedAt: new Date('2023-11-15').toISOString(), status: PaperStatus.UNDER_REVIEW, keywords: ['ai', 'medicine', 'healthcare'], reviewerIds: ['user-2', 'user-5'] },
  { id: 'paper-3', title: 'Climate Change: A Data-Driven Analysis', abstract: 'Analyzing climate data from the last 50 years to project future trends.', authorId: 'user-6', authorName: 'Dr. Frank Author', submittedAt: new Date('2023-12-05').toISOString(), status: PaperStatus.PENDING, keywords: ['climate', 'data', 'environment'], reviewerIds: [] },
  { id: 'paper-4', title: 'Blockchain Beyond Cryptocurrency', abstract: 'Investigating novel use cases for blockchain technology in supply chain management.', authorId: 'user-6', authorName: 'Dr. Frank Author', submittedAt: new Date('2023-09-20').toISOString(), status: PaperStatus.ACCEPTED, keywords: ['blockchain', 'supply chain', 'technology'], reviewerIds: ['user-5'] },
  { id: 'paper-5', title: 'The Psychology of Social Media', abstract: 'A study on the effects of social media usage on mental health in adolescents.', authorId: 'user-1', authorName: 'Dr. Alice Author', submittedAt: new Date('2024-01-10').toISOString(), status: PaperStatus.PENDING, keywords: ['psychology', 'social media', 'mental health'], reviewerIds: [] },
  { id: 'paper-6', title: 'Advanced Nanotechnology Materials', abstract: 'Exploring the synthesis and application of new-age nanotechnology-based materials.', authorId: 'user-1', authorName: 'Dr. Alice Author', submittedAt: new Date('2024-01-20').toISOString(), status: PaperStatus.REVISION_REQUESTED, keywords: ['nanotechnology', 'materials', 'synthesis'], reviewerIds: ['user-5'] },
];

const mockPayments: Payment[] = [
    { id: 'payment-1', userId: 'user-1', paperId: 'paper-1', paperTitle: 'The Future of Quantum Computing', amount: 150, currency: 'USD', paidAt: new Date('2023-10-15').toISOString(), transactionId: 'txn_1a2b3c4d5e', status: 'Completed' },
    { id: 'payment-2', userId: 'user-6', paperId: 'paper-4', paperTitle: 'Blockchain Beyond Cryptocurrency', amount: 150, currency: 'USD', paidAt: new Date('2023-09-30').toISOString(), transactionId: 'txn_6f7g8h9i0j', status: 'Completed' },
];

// --- API FUNCTIONS ---

const simulateDelay = <T>(data: T, delay: number = 500): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), delay));

export const getUsers = (): Promise<User[]> => simulateDelay(mockUsers);
export const getReviewers = (): Promise<User[]> => simulateDelay(mockUsers.filter(u => u.role === UserRole.REVIEWER));
export const getPapers = (): Promise<Paper[]> => simulateDelay(mockPapers);
export const getPapersByAuthor = (authorId: string): Promise<Paper[]> => simulateDelay(mockPapers.filter(p => p.authorId === authorId));
export const getPapersForReviewer = (reviewerId: string): Promise<Paper[]> => simulateDelay(mockPapers.filter(p => p.reviewerIds.includes(reviewerId)));
export const getPaperById = (paperId: string): Promise<Paper | undefined> => simulateDelay(mockPapers.find(p => p.id === paperId));
export const getPaymentsByUserId = (userId: string): Promise<Payment[]> => simulateDelay(mockPayments.filter(p => p.userId === userId));

export const createPaymentIntent = (amount: number): Promise<{ success: boolean; clientSecret?: string; message?: string }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const clientSecret = `pi_${Math.random().toString(36).substring(2)}_secret_${Math.random().toString(36).substring(2)}`;
            console.log("Generated Client Secret:", clientSecret);
            resolve({ success: true, clientSecret });
        }, 500);
    });
};

export const submitPaper = (paperData: Omit<Paper, 'id' | 'submittedAt' | 'status' | 'reviewerIds' | 'doi'>): Promise<{ success: true; paper: Paper }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const newPaper: Paper = {
                ...paperData,
                id: `paper-${mockPapers.length + 1}`,
                submittedAt: new Date().toISOString(),
                status: PaperStatus.PENDING,
                reviewerIds: [],
            };
            mockPapers.push(newPaper);
            // Email to author confirming submission
            const author = mockUsers.find(u => u.id === newPaper.authorId);
            if(author) {
                sendEmail(
                    author,
                    `Submission Confirmation: "${newPaper.title}"`,
                    `Dear ${author.name},\n\nThis email confirms that we have successfully received your paper submission titled "${newPaper.title}". It will now be reviewed for assignment to our peer reviewers.\n\nYou can track its status in your dashboard.\n\nThank you,\nScholarly Team`
                );
            }
            resolve({ success: true, paper: newPaper });
        }, 500);
    });
};

export const submitRevision = (paperId: string, file: File): Promise<{ success: boolean; paper?: Paper }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const paperIndex = mockPapers.findIndex(p => p.id === paperId);
            if (paperIndex > -1) {
                mockPapers[paperIndex].status = PaperStatus.UNDER_REVIEW;
                mockPapers[paperIndex].revisedAt = new Date().toISOString();
                console.log(`Revision for ${file.name} submitted for paper ${paperId}.`);
                resolve({ success: true, paper: mockPapers[paperIndex] });
            } else {
                resolve({ success: false });
            }
        }, 500);
    });
};


export const submitReview = (review: Review): Promise<{ success: boolean }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const paperIndex = mockPapers.findIndex(p => p.id === review.paperId);
            if (paperIndex > -1) {
                const paper = mockPapers[paperIndex];
                const author = mockUsers.find(u => u.id === paper.authorId);
                const reviewer = mockUsers.find(u => u.id === review.reviewerId);
                let newStatus: PaperStatus;
                let authorSubject: string = '';
                let authorBody: string = '';

                switch (review.decision) {
                    case 'Accept':
                        newStatus = PaperStatus.ACCEPTED;
                        authorSubject = `Congratulations! Your paper "${paper.title}" has been accepted.`;
                        authorBody = `Dear ${author?.name},\n\nWe are pleased to inform you that your paper has been accepted for publication following the peer review process.\n\nReviewer Remarks:\n${review.remarks}\n\nNext steps will follow shortly.\n\nSincerely,\nScholarly Team`;
                        break;
                    case 'Reject':
                        newStatus = PaperStatus.REJECTED;
                         authorSubject = `Decision on your submission: "${paper.title}"`;
                         authorBody = `Dear ${author?.name},\n\nThank you for submitting your work. After careful consideration and peer review, we regret to inform you that we are unable to accept your paper for publication at this time.\n\nReviewer Remarks:\n${review.remarks}\n\nWe wish you the best of luck with your future submissions.\n\nSincerely,\nScholarly Team`;
                        break;
                    case 'Request Revision':
                        newStatus = PaperStatus.REVISION_REQUESTED;
                        authorSubject = `Revision Requested for your paper: "${paper.title}"`;
                        authorBody = `Dear ${author?.name},\n\nYour paper has been reviewed, and the reviewer has requested some revisions before a final decision can be made. Please review the feedback below and upload a revised manuscript through your dashboard.\n\nReviewer Remarks:\n${review.remarks}\n\nSincerely,\nScholarly Team`;
                        break;
                }
                
                mockPapers[paperIndex].status = newStatus;

                // Notify author and reviewer
                if(author) sendEmail(author, authorSubject, authorBody);
                if(reviewer) sendEmail(reviewer, "Review Submitted Successfully", `Dear ${reviewer.name},\n\nThank you for submitting your review for the paper "${paper.title}". We appreciate your valuable contribution to the peer review process.\n\nSincerely,\nScholarly Team`);
                
                resolve({ success: true });
            } else {
                resolve({ success: false });
            }
        }, 500);
    });
};

export const assignReviewerToPaper = (paperId: string, reviewerId: string): Promise<{ success: boolean; message?: string }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const paperIndex = mockPapers.findIndex(p => p.id === paperId);
            if (paperIndex > -1) {
                if (!mockPapers[paperIndex].reviewerIds.includes(reviewerId)) {
                    mockPapers[paperIndex].reviewerIds.push(reviewerId);
                }
                mockPapers[paperIndex].status = PaperStatus.UNDER_REVIEW;

                // Notify Author
                const paper = mockPapers[paperIndex];
                const author = mockUsers.find(u => u.id === paper.authorId);
                if (author) {
                    sendEmail(
                        author,
                        `Update on your submission: "${paper.title}"`,
                        `Dear ${author.name},\n\nYour paper submission has been assigned to a peer reviewer and is now officially under review.\n\nYou can continue to track its status in your dashboard.\n\nThank you,\nScholarly Team`
                    );
                }

                resolve({ success: true });
            } else {
                resolve({ success: false, message: "Paper not found." });
            }
        }, 500);
    });
};

export const publishPaper = (paperId: string): Promise<{ success: boolean; message?: string }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const paperIndex = mockPapers.findIndex(p => p.id === paperId);
            if (paperIndex > -1) {
                const paper = mockPapers[paperIndex];
                paper.status = PaperStatus.PUBLISHED;
                
                // Generate a unique, standardized DOI
                const year = new Date().getFullYear();
                const randomNumber = Math.floor(Math.random() * 900) + 100; // Random 3-digit number
                paper.doi = `10.5555/scholarly.${year}.${randomNumber}`;
                
                const author = mockUsers.find(u => u.id === paper.authorId);

                // Notify Author
                if (author) {
                    sendEmail(
                        author,
                        `Your paper "${paper.title}" has been published!`,
                        `Dear ${author.name},\n\nCongratulations! Your paper has been officially published on Scholarly.\n\nIt is now available in our journal library with the DOI: ${paper.doi}.\n\nThank you for your contribution.\n\nSincerely,\nScholarly Team`
                    );
                }

                // Notify Reviewers
                paper.reviewerIds.forEach(reviewerId => {
                    const reviewer = mockUsers.find(u => u.id === reviewerId);
                    if(reviewer) {
                        sendEmail(
                            reviewer,
                            `Paper you reviewed has been published: "${paper.title}"`,
                            `Dear ${reviewer.name},\n\nThe paper "${paper.title}", which you recently reviewed, has now been published. Thank you again for your essential contribution to the peer review process.\n\nSincerely,\nScholarly Team`
                        );
                    }
                });

                resolve({ success: true });
            } else {
                resolve({ success: false, message: "Paper not found." });
            }
        }, 500);
    });
};

export const registerUser = (name: string, email: string, role: UserRole): Promise<{ success: boolean; user?: User; message?: string }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const existingUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (existingUser) {
                resolve({ success: false, message: 'A user with this email already exists.' });
                return;
            }

            const newUser: User = {
                id: `user-${mockUsers.length + 1}`,
                name,
                email,
                role: role,
                avatar: `https://i.pravatar.cc/150?u=user-${mockUsers.length + 1}`,
            };

            mockUsers.push(newUser);
            resolve({ success: true, user: newUser });
        }, 500);
    });
};