// ACT Matrix Application - Educational Content Module
(function() {
    'use strict';
    
    /* global React */
    const { useState, useEffect } = React;
    const e = React.createElement;
    
    // ============================================================================
    // Content Manager - Educational content and exercises
    // ============================================================================
    window.ContentManager = {
        /**
         * Get all educational content organized by category
         * @returns {Object} Content organized by categories
         */
        getContent() {
            return {
                introduction: {
                    id: 'introduction',
                    title: 'Introduction to ACT',
                    icon: '🎯',
                    sections: [
                        {
                            id: 'what-is-act',
                            title: 'What is ACT?',
                            content: [
                                'Acceptance and Commitment Therapy (ACT) is an evidence-based psychological intervention that uses acceptance and mindfulness strategies, together with commitment and behavior change strategies, to increase psychological flexibility.',
                                'ACT is based on the idea that psychological suffering is often caused by experiential avoidance, cognitive entanglement, and resulting psychological rigidity that leads to a failure to take needed behavioral steps in accord with core values.',
                                'The goal of ACT is not to eliminate difficult feelings, but rather to be present with what life brings us and to "move toward valued behavior."'
                            ]
                        },
                        {
                            id: 'psychological-flexibility',
                            title: 'Psychological Flexibility',
                            content: [
                                'Psychological flexibility is the primary goal of ACT. It involves being able to intentionally act in ways that are beneficial and helpful to oneself, adapting to changing situations, and maintaining awareness of the present moment.',
                                'Psychological flexibility allows you to:',
                                '• Be present and aware in the current moment',
                                '• Accept difficult thoughts and feelings without struggle',
                                '• Choose actions based on your values',
                                '• Persist or change behavior based on what matters most to you'
                            ]
                        },
                        {
                            id: 'six-core-processes',
                            title: 'The Six Core Processes',
                            content: [
                                'ACT is built on six core processes that work together to develop psychological flexibility:',
                                '',
                                '1. Acceptance: Making room for difficult emotions and experiences without trying to change or avoid them.',
                                '',
                                '2. Cognitive Defusion: Changing your relationship with thoughts, learning to see thoughts as just thoughts rather than absolute truths.',
                                '',
                                '3. Present Moment Awareness: Focusing on living in the current moment mindfully, being fully present with your experience.',
                                '',
                                '4. Self as Context: Developing a perspective of self that is separate from thoughts and experiences, observing yourself from a broader perspective.',
                                '',
                                '5. Values: Identifying and clarifying what is truly important and meaningful in your life.',
                                '',
                                '6. Committed Action: Taking intentional steps that align with your identified values, even in the presence of difficult thoughts and feelings.'
                            ]
                        },
                        {
                            id: 'acceptance-examples',
                            title: 'Acceptance: What It Looks Like',
                            content: [
                                'Acceptance means making room for discomfort so you can move toward what matters.',
                                'Examples:',
                                '• Feeling anxious before a session and still showing up on time.',
                                '• Noticing sadness and allowing it to be present while taking care of responsibilities.',
                                '• Letting urges be there without immediately acting on them.',
                                '',
                                'Target over time: less struggle with feelings, more willingness to stay engaged.'
                            ]
                        },
                        {
                            id: 'defusion-examples',
                            title: 'Cognitive Defusion: What It Looks Like',
                            content: [
                                'Defusion means seeing thoughts as thoughts, not rules.',
                                'Examples:',
                                '• "I am having the thought that I am not good enough."',
                                '• Naming a recurring thought as a story: "Here is the failure story."',
                                '• Reading a thought slowly to reduce its power.',
                                '',
                                'Target over time: less automatic behavior driven by thoughts.'
                            ]
                        },
                        {
                            id: 'present-moment-examples',
                            title: 'Present Moment Awareness: What It Looks Like',
                            content: [
                                'This is the skill of returning attention to what is happening right now.',
                                'Examples:',
                                '• Noticing your breath when your mind races.',
                                '• Grounding with senses before making a decision.',
                                '• Pausing for 10 seconds before responding to a trigger.',
                                '',
                                'Target over time: more pauses, more choice in how you respond.'
                            ]
                        },
                        {
                            id: 'self-as-context-examples',
                            title: 'Self as Context: What It Looks Like',
                            content: [
                                'Self as context is the observing self that can notice thoughts and feelings without being them.',
                                'Examples:',
                                '• "I notice anxiety is here" instead of "I am anxious."',
                                '• Holding multiple emotions at once without being overwhelmed.',
                                '• Observing patterns across weeks without self-judgment.',
                                '',
                                'Target over time: more stability and perspective when emotions shift.'
                            ]
                        },
                        {
                            id: 'values-examples',
                            title: 'Values: What It Looks Like',
                            content: [
                                'Values are life directions, not outcomes.',
                                'Examples:',
                                '• Connection: choosing honesty in a relationship.',
                                '• Health: taking a short walk even when motivation is low.',
                                '• Growth: practicing a new skill despite discomfort.',
                                '',
                                'Target over time: clearer priorities and consistent direction.'
                            ]
                        },
                        {
                            id: 'committed-action-examples',
                            title: 'Committed Action: What It Looks Like',
                            content: [
                                'Committed action means taking steps that align with values, even when it is hard.',
                                'Examples:',
                                '• Scheduling a check-in with a friend despite social anxiety.',
                                '• Completing a small task that supports a long-term goal.',
                                '• Following a plan when your mind says "not today."',
                                '',
                                'Target over time: more value-consistent behavior and follow-through.'
                            ]
                        },
                        {
                            id: 'processes-over-time',
                            title: 'Tracking Progress Over Time',
                            content: [
                                'Across sessions we track how these processes show up in daily life.',
                                'We look for patterns: what triggers away moves, what helps toward moves, and which values are most active.',
                                'Over time, the goal is not to eliminate discomfort but to reduce avoidance and increase flexible, values-based action.',
                                '',
                                'You will see this reflected in your matrix entries and in the notes tied to each date of service.'
                            ]
                        }
                    ]
                },
                matrix: {
                    id: 'matrix',
                    title: 'Understanding the ACT Matrix',
                    icon: '📊',
                    sections: [
                        {
                            id: 'matrix-overview',
                            title: 'What is the ACT Matrix?',
                            content: [
                                'The ACT Matrix is a simple visual tool for clarifying values and noticing behavioral patterns. It helps you distinguish between actions that move you toward what you value and those that move you away.',
                                'The matrix is organized into four quadrants based on two key dimensions:',
                                '• Vertical Axis: Inner Experience vs. Outer Experience',
                                '• Horizontal Axis: Toward Moves vs. Away Moves',
                                'This framework helps you pause, step back, and notice your experiences, enhancing self-awareness and psychological flexibility.'
                            ]
                        },
                        {
                            id: 'matrix-in-session',
                            title: 'How the Matrix Relates to Your Session',
                            content: [
                                'Each date of service reflects what we discussed and captured in the matrix during that session.',
                                'The entries you see are the concrete examples of your values, inner experiences, and actions from that day.',
                                'Over time, the matrix helps us see patterns: what pulls you away, what supports toward moves, and where values can guide next steps.'
                            ]
                        },
                        {
                            id: 'quadrant-1',
                            title: 'Quadrant 1: Away Moves (Observable)',
                            content: [
                                'This quadrant represents external behaviors and actions that move you away from your personal values.',
                                'These are observable actions taken to avoid or escape challenging external situations. They are reactive behaviors disconnected from your core values.',
                                'Examples:',
                                '• Avoiding social situations due to anxiety',
                                '• Procrastinating on important tasks',
                                '• Engaging in unhealthy coping behaviors',
                                '• Withdrawing from meaningful relationships',
                                '',
                                'Recognizing these patterns is the first step toward making different choices.'
                            ]
                        },
                        {
                            id: 'quadrant-2',
                            title: 'Quadrant 2: Toward Moves (Observable)',
                            content: [
                                'This quadrant represents external actions and behaviors aligned with your personal values.',
                                'These are purposeful, meaningful actions that support your goals and create positive life outcomes. They represent committed action in the direction of what matters most to you.',
                                'Examples:',
                                '• Engaging in meaningful conversations',
                                '• Pursuing personal growth activities',
                                '• Taking care of your physical health',
                                '• Contributing to your community',
                                '• Working toward important goals',
                                '',
                                'These are the behaviors you want to cultivate and increase in your life.'
                            ]
                        },
                        {
                            id: 'quadrant-3',
                            title: 'Quadrant 3: Inner Experience (Away)',
                            content: [
                                'This quadrant represents internal thoughts, feelings, and urges that you try to avoid or escape from.',
                                'These are the uncomfortable internal experiences that often trigger avoidance behaviors. They include thoughts, emotions, sensations, and memories that create psychological barriers.',
                                'Examples:',
                                '• Anxiety and worry',
                                '• Self-critical thoughts',
                                '• Painful memories',
                                '• Uncomfortable physical sensations',
                                '• Fear of failure or rejection',
                                '',
                                'ACT teaches us to notice and accept these experiences rather than struggle against them.'
                            ]
                        },
                        {
                            id: 'quadrant-4',
                            title: 'Quadrant 4: Inner Experience (Toward)',
                            content: [
                                'This quadrant represents positive internal experiences aligned with your personal values.',
                                'These include thoughts, feelings, and motivations that support meaningful action and personal growth. They are the inner experiences that guide you toward what matters.',
                                'Examples:',
                                '• Sense of purpose and meaning',
                                '• Compassion for self and others',
                                '• Motivation aligned with values',
                                '• Feelings of connection',
                                '• Hope and inspiration',
                                '',
                                'Cultivating awareness of these experiences helps guide your actions toward what truly matters.'
                            ]
                        },
                        {
                            id: 'toward-away-spotting',
                            title: 'How to Spot Toward vs. Away Moves',
                            content: [
                                'Ask two simple questions:',
                                '1) Does this move me closer to the life I want to build?',
                                '2) Or does it help me avoid or escape something uncomfortable?',
                                '',
                                'Examples:',
                                '• Toward: sending a text to repair a relationship.',
                                '• Away: ignoring messages to avoid conflict.',
                                '• Toward: completing a small task aligned with a goal.',
                                '• Away: binge scrolling to escape anxiety.',
                                '',
                                'If you are unsure, ask: "What value would this action serve if I did it on purpose?"'
                            ]
                        },
                        {
                            id: 'values-matrix-companion',
                            title: 'Guided Values Clarification (Companion Tool)',
                            content: [
                                'You can use the Values Matrix companion tool to clarify what matters most and compare value choices.',
                                'Open this tool in a new tab and follow the prompts:',
                                'https://close-magenta-wallaby.intern.rabbitos.app/final/index.html',
                                '',
                                'Bring the results back into the matrix as concrete values and toward moves.'
                            ]
                        },
                        {
                            id: 'using-matrix',
                            title: 'How to Use the Matrix',
                            content: [
                                'The ACT Matrix is a practical tool for both therapists and individuals working on psychological flexibility:',
                                '',
                                '1. Identify Your Values: Start by clarifying what truly matters to you in life (Quadrant 2 and 4).',
                                '',
                                '2. Notice Away Moves: Recognize behaviors and thoughts that move you away from your values (Quadrant 1 and 3).',
                                '',
                                '3. Observe Without Judgment: Simply notice these patterns without criticizing yourself.',
                                '',
                                '4. Choose Toward Moves: Consciously choose actions aligned with your values, even when difficult feelings arise.',
                                '',
                                '5. Practice Regularly: Use the matrix consistently to build awareness and psychological flexibility.',
                                '',
                                'The matrix helps you see the relationship between your inner experiences and outer behaviors, empowering you to make choices that align with your values.'
                            ]
                        }
                    ]
                },
                exercises: {
                    id: 'exercises',
                    title: 'Practical Exercises',
                    icon: '🧘',
                    sections: [
                        {
                            id: 'values-clarification',
                            title: 'Values Clarification Exercise',
                            duration: '15 minutes',
                            content: [
                                'This exercise helps you identify and clarify what is truly important and meaningful in your life.',
                                '',
                                'Instructions:',
                                '1. Find a quiet space where you won\'t be disturbed.',
                                '2. Consider different life domains: relationships, work, health, personal growth, community.',
                                '3. For each domain, ask yourself: "What do I want my life to stand for in this area?"',
                                '4. Write down your values, not goals or outcomes, but the qualities you want to embody.',
                                '5. Reflect on how your current actions align with these values.',
                                '',
                                'Remember: Values are directions, not destinations. They guide your journey rather than define an endpoint.'
                            ]
                        },
                        {
                            id: 'mindfulness-practice',
                            title: 'Present Moment Awareness',
                            duration: '10 minutes',
                            content: [
                                'This mindfulness exercise helps you develop present moment awareness, a key component of psychological flexibility.',
                                '',
                                'Instructions:',
                                '1. Sit comfortably with your feet on the ground and hands resting gently.',
                                '2. Close your eyes or maintain a soft gaze downward.',
                                '3. Notice your breath - the sensation of air moving in and out.',
                                '4. When your mind wanders (and it will), gently bring attention back to your breath.',
                                '5. Expand awareness to include sounds, sensations, and thoughts.',
                                '6. Practice observing without judging or trying to change anything.',
                                '',
                                'Practice this daily to strengthen your ability to stay present with your experience.'
                            ]
                        },
                        {
                            id: 'cognitive-defusion',
                            title: 'Cognitive Defusion Techniques',
                            duration: '10 minutes',
                            content: [
                                'These techniques help you create distance from difficult thoughts and see them as mental events rather than absolute truths.',
                                '',
                                'Technique 1 - Naming the Story:',
                                'When you notice a recurring negative thought pattern, name it: "Ah, there\'s the \'I\'m not good enough\' story again."',
                                '',
                                'Technique 2 - Thanking Your Mind:',
                                'When an unhelpful thought appears, say "Thank you, mind, for that thought" and return to what you were doing.',
                                '',
                                'Technique 3 - Leaves on a Stream:',
                                'Imagine placing each thought on a leaf floating down a stream, watching it drift away without holding onto it.',
                                '',
                                'Technique 4 - Silly Voices:',
                                'Repeat the thought in a silly cartoon voice to reduce its emotional impact and see it as just words.',
                                '',
                                'Practice these regularly to develop a more flexible relationship with your thoughts.'
                            ]
                        },
                        {
                            id: 'acceptance-practice',
                            title: 'Acceptance and Willingness',
                            duration: '15 minutes',
                            content: [
                                'This exercise helps you practice acceptance - making room for difficult emotions without trying to change them.',
                                '',
                                'Instructions:',
                                '1. Identify a difficult emotion you\'re currently experiencing.',
                                '2. Notice where you feel it in your body.',
                                '3. Instead of pushing it away, imagine making space for it.',
                                '4. Breathe into the sensation, allowing it to be there.',
                                '5. Say to yourself: "I can have this feeling and still take action toward what matters."',
                                '6. Notice that you can hold this emotion and still function.',
                                '',
                                'Acceptance doesn\'t mean liking or wanting the feeling - it means allowing it to be present without struggle.',
                                '',
                                'Remember: What we resist persists. Acceptance reduces the struggle and frees up energy for valued action.'
                            ]
                        },
                        {
                            id: 'bulls-eye',
                            title: 'Bull\'s Eye Exercise',
                            duration: '20 minutes',
                            content: [
                                'The Bull\'s Eye exercise, developed by Tobias Lundgren, helps you assess how closely your actions align with your values.',
                                '',
                                'Instructions:',
                                '1. Draw a target with concentric circles (bull\'s eye in center).',
                                '2. Choose a life domain (e.g., relationships, work, health).',
                                '3. Identify your core value in that domain.',
                                '4. Mark where you are currently: center = fully aligned with values, outer rings = far from values.',
                                '5. Reflect on what moves you closer to or further from the bull\'s eye.',
                                '6. Identify one concrete action that would move you closer to center.',
                                '',
                                'Repeat this exercise for different life domains to get a comprehensive view of your value alignment.',
                                '',
                                'Use this regularly to track your progress and adjust your actions.'
                            ]
                        },
                        {
                            id: 'committed-action',
                            title: 'Committed Action Planning',
                            duration: '15 minutes',
                            content: [
                                'This exercise helps you translate your values into concrete, committed actions.',
                                '',
                                'Instructions:',
                                '1. Choose one value that\'s important to you.',
                                '2. Identify a specific, achievable action that aligns with this value.',
                                '3. Make it SMART: Specific, Measurable, Achievable, Relevant, Time-bound.',
                                '4. Anticipate barriers (thoughts, feelings, situations) that might arise.',
                                '5. Plan how you\'ll respond to these barriers using ACT skills.',
                                '6. Commit to taking the action within a specific timeframe.',
                                '7. After completing the action, reflect on the experience.',
                                '',
                                'Example: If you value connection, commit to calling a friend this week, even if anxiety shows up.',
                                '',
                                'Remember: Committed action means taking steps toward your values even when it\'s uncomfortable.'
                            ]
                        }
                    ]
                },
                resources: {
                    id: 'resources',
                    title: 'Additional Resources',
                    icon: '📚',
                    sections: [
                        {
                            id: 'key-concepts',
                            title: 'Key ACT Concepts',
                            content: [
                                'Experiential Avoidance: The attempt to avoid or escape from difficult internal experiences (thoughts, feelings, sensations), which often leads to increased suffering.',
                                '',
                                'Cognitive Fusion: Being "fused" with thoughts, treating them as literal truths rather than mental events.',
                                '',
                                'Values vs. Goals: Values are ongoing directions (like "being a loving parent"), while goals are achievable outcomes (like "attend my child\'s recital").',
                                '',
                                'Willingness: The active choice to experience difficult internal events in service of valued action.',
                                '',
                                'Creative Hopelessness: Recognizing that control strategies for managing internal experiences often don\'t work and may make things worse.',
                                '',
                                'Self-as-Context: The observing self that is distinct from thoughts, feelings, and experiences - the "you" that notices your experiences.'
                            ]
                        },
                        {
                            id: 'therapeutic-tips',
                            title: 'Tips for Therapeutic Practice',
                            content: [
                                'For Therapists Using the ACT Matrix:',
                                '',
                                '• Use the matrix as a consistent framework across sessions',
                                '• Help clients populate all four quadrants gradually',
                                '• Focus on noticing patterns without judgment',
                                '• Connect away moves to underlying values',
                                '• Celebrate toward moves, no matter how small',
                                '• Use the matrix for case conceptualization',
                                '• Adapt the language to fit your client\'s understanding',
                                '• Return to the matrix when clients feel stuck',
                                '',
                                'For Individuals:',
                                '',
                                '• Practice self-compassion as you notice patterns',
                                '• Start small with toward moves',
                                '• Use the matrix as a daily check-in tool',
                                '• Share your matrix with trusted supporters',
                                '• Remember that awareness itself is progress'
                            ]
                        },
                        {
                            id: 'further-learning',
                            title: 'Further Learning',
                            content: [
                                'To deepen your understanding of ACT and the ACT Matrix:',
                                '',
                                'Recommended Reading:',
                                '• "The Happiness Trap" by Russ Harris',
                                '• "Get Out of Your Mind and Into Your Life" by Steven Hayes',
                                '• "ACT Made Simple" by Russ Harris (for professionals)',
                                '• "The ACT Matrix" by Kevin Polk',
                                '',
                                'Online Resources:',
                                '• Association for Contextual Behavioral Science (ACBS)',
                                '• ACT Mindfully website',
                                '• The Happiness Trap online program',
                                '',
                                'Professional Training:',
                                '• ACBS workshops and conferences',
                                '• ACT Matrix training programs',
                                '• Peer consultation groups',
                                '',
                                'Remember: ACT is both a therapeutic approach and a way of living. The more you practice these principles in your own life, the more naturally they\'ll integrate into your work with others.'
                            ]
                        }
                    ]
                }
            };
        },
        
        /**
         * Get content by category ID
         * @param {string} categoryId - Category identifier
         * @returns {Object|null} Category content or null
         */
        getCategory(categoryId) {
            const content = this.getContent();
            return content[categoryId] || null;
        },
        
        /**
         * Search content by keyword
         * @param {string} query - Search query
         * @returns {Array} Array of matching sections
         */
        searchContent(query) {
            if (!query || query.trim().length === 0) {
                return [];
            }
            
            const content = this.getContent();
            const results = [];
            const searchTerm = query.toLowerCase();
            
            Object.values(content).forEach(category => {
                category.sections.forEach(section => {
                    const titleMatch = section.title.toLowerCase().includes(searchTerm);
                    const contentMatch = section.content.some(text => 
                        text.toLowerCase().includes(searchTerm)
                    );
                    
                    if (titleMatch || contentMatch) {
                        results.push({
                            categoryId: category.id,
                            categoryTitle: category.title,
                            sectionId: section.id,
                            sectionTitle: section.title,
                            preview: section.content[0].substring(0, 150) + '...'
                        });
                    }
                });
            });
            
            return results;
        },
        
        /**
         * Track content progress
         * @param {string} sectionId - Section identifier
         */
        markAsRead(sectionId) {
            const readSections = window.StorageManager.loadData('act_content_read', []);
            if (!readSections.includes(sectionId)) {
                readSections.push(sectionId);
                window.StorageManager.saveData('act_content_read', readSections);
            }
        },
        
        /**
         * Check if section has been read
         * @param {string} sectionId - Section identifier
         * @returns {boolean} Read status
         */
        isRead(sectionId) {
            const readSections = window.StorageManager.loadData('act_content_read', []);
            return readSections.includes(sectionId);
        },
        
        /**
         * Get reading progress
         * @returns {Object} Progress statistics
         */
        getProgress() {
            const content = this.getContent();
            const readSections = window.StorageManager.loadData('act_content_read', []);
            
            let totalSections = 0;
            Object.values(content).forEach(category => {
                totalSections += category.sections.length;
            });
            
            return {
                read: readSections.length,
                total: totalSections,
                percentage: totalSections > 0 ? Math.round((readSections.length / totalSections) * 100) : 0
            };
        }
    };
    
    // ============================================================================
    // Content View Components
    // ============================================================================
    
    /**
     * Content Section Component
     */
    function ContentSection({ section }) {
        const [isExpanded, setIsExpanded] = useState(false);
        const isRead = window.ContentManager.isRead(section.id);
        
        const handleToggle = () => {
            setIsExpanded(!isExpanded);
            if (!isExpanded && !isRead) {
                window.ContentManager.markAsRead(section.id);
            }
        };
        
        return e('div', {
            className: 'content-section',
            style: {
                marginBottom: 'var(--spacing-md)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden'
            }
        },
            // Section Header
            e('button', {
                className: 'content-section-header',
                onClick: handleToggle,
                style: {
                    width: '100%',
                    padding: 'var(--spacing-md)',
                    background: isExpanded ? 'var(--bg-secondary)' : 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: 'var(--font-weight-semibold)'
                }
            },
                e('span', null,
                    isRead ? '✓ ' : '',
                    section.title,
                    section.duration ? e('span', {
                        style: {
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--text-secondary)',
                            marginLeft: 'var(--spacing-sm)',
                            fontWeight: 'normal'
                        }
                    }, `(${section.duration})`) : null
                ),
                e('span', null, isExpanded ? '▼' : '▶')
            ),
            
            // Section Content
            isExpanded && e('div', {
                className: 'content-section-body',
                style: {
                    padding: 'var(--spacing-lg)',
                    lineHeight: '1.8'
                }
            },
                section.content.map((paragraph, index) =>
                    e('p', {
                        key: index,
                        style: {
                            marginBottom: paragraph === '' ? 'var(--spacing-sm)' : 'var(--spacing-md)',
                            whiteSpace: 'pre-wrap'
                        }
                    }, paragraph)
                )
            )
        );
    }
    
    /**
     * Category View Component
     */
    function CategoryView({ category, onBack }) {
        useEffect(() => {
            window.scrollTo(0, 0);
        }, [category.id]);
        
        return e('div', { className: 'category-view' },
            // Back Button
            e('button', {
                className: 'btn btn-outline',
                onClick: onBack,
                style: { marginBottom: 'var(--spacing-lg)' }
            }, '← Back to Categories'),
            
            // Category Header
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' },
                        category.icon, ' ', category.title
                    )
                )
            ),
            
            // Sections
            e('div', { className: 'card' },
                e('div', { className: 'card-body' },
                    category.sections.map(section =>
                        e(ContentSection, {
                            key: section.id,
                            section: section,
                            categoryId: category.id
                        })
                    )
                )
            )
        );
    }
    
    /**
     * Search Results Component
     */
    function SearchResults({ results, onSelectResult }) {
        if (results.length === 0) {
            return e('div', { className: 'alert alert-info' },
                'No results found. Try different keywords.'
            );
        }
        
        return e('div', { className: 'search-results' },
            results.map((result, index) =>
                e('div', {
                    key: index,
                    className: 'search-result-item',
                    style: {
                        padding: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-sm)',
                        background: 'var(--bg-secondary)',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer'
                    },
                    onClick: () => onSelectResult(result)
                },
                    e('div', {
                        style: {
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--text-secondary)',
                            marginBottom: 'var(--spacing-xs)'
                        }
                    }, result.categoryTitle),
                    e('h4', {
                        style: {
                            fontSize: 'var(--font-size-lg)',
                            fontWeight: 'var(--font-weight-semibold)',
                            marginBottom: 'var(--spacing-xs)'
                        }
                    }, result.sectionTitle),
                    e('p', {
                        style: {
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--text-secondary)'
                        }
                    }, result.preview)
                )
            )
        );
    }
    
    /**
     * Progress Indicator Component
     */
    function ProgressIndicator() {
        const [progress, setProgress] = useState({ read: 0, total: 0, percentage: 0 });
        
        useEffect(() => {
            const updateProgress = () => {
                setProgress(window.ContentManager.getProgress());
            };
            updateProgress();
            
            // Update progress every second when component is visible
            const interval = setInterval(updateProgress, 1000);
            return () => clearInterval(interval);
        }, []);
        
        return e('div', {
            style: {
                padding: 'var(--spacing-md)',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--spacing-lg)'
            }
        },
            e('div', {
                style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 'var(--spacing-sm)'
                }
            },
                e('span', { style: { fontWeight: 'var(--font-weight-semibold)' } }, 'Reading Progress'),
                e('span', null, `${progress.read} / ${progress.total} sections`)
            ),
            e('div', {
                style: {
                    height: '8px',
                    background: 'var(--border-color)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden'
                }
            },
                e('div', {
                    style: {
                        height: '100%',
                        width: `${progress.percentage}%`,
                        background: 'var(--color-primary)',
                        transition: 'width 0.3s ease'
                    }
                })
            ),
            e('div', {
                style: {
                    marginTop: 'var(--spacing-xs)',
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--text-secondary)',
                    textAlign: 'right'
                }
            }, `${progress.percentage}% complete`)
        );
    }
    
    // ============================================================================
    // Main Content View Component
    // ============================================================================
    window.ContentView = function ContentView() {
        const [selectedCategory, setSelectedCategory] = useState(null);
        const [searchQuery, setSearchQuery] = useState('');
        const [searchResults, setSearchResults] = useState([]);
        const [isSearching, setIsSearching] = useState(false);
        
        const content = window.ContentManager.getContent();
        const categories = Object.values(content);
        
        const handleSearch = (query) => {
            setSearchQuery(query);
            if (query.trim().length > 0) {
                const results = window.ContentManager.searchContent(query);
                setSearchResults(results);
                setIsSearching(true);
            } else {
                setSearchResults([]);
                setIsSearching(false);
            }
        };
        
        const handleSelectResult = (result) => {
            const category = window.ContentManager.getCategory(result.categoryId);
            setSelectedCategory(category);
            setIsSearching(false);
            setSearchQuery('');
        };
        
        const handleBack = () => {
            setSelectedCategory(null);
            setIsSearching(false);
        };
        
        // Show category view if selected
        if (selectedCategory) {
            return e(CategoryView, {
                category: selectedCategory,
                onBack: handleBack
            });
        }
        
        // Show main content view
        return e('div', { className: 'content-view' },
            // Header
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '📚 Educational Content'),
                    e('p', { className: 'card-subtitle' },
                        'Learn about ACT principles and practice exercises'
                    )
                )
            ),
            
            // Progress Indicator
            e('div', { className: 'card' },
                e('div', { className: 'card-body' },
                    e(ProgressIndicator)
                )
            ),
            
            // Search Bar
            e('div', { className: 'card' },
                e('div', { className: 'card-body' },
                    e('input', {
                        type: 'text',
                        className: 'form-input',
                        placeholder: 'Search content...',
                        value: searchQuery,
                        onChange: (ev) => handleSearch(ev.target.value),
                        style: { width: '100%' }
                    })
                )
            ),
            
            // Search Results or Categories
            e('div', { className: 'card' },
                e('div', { className: 'card-body' },
                    isSearching
                        ? e(SearchResults, {
                            results: searchResults,
                            onSelectResult: handleSelectResult
                        })
                        : e('div', {
                            className: 'categories-grid',
                            style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                                gap: 'var(--spacing-lg)'
                            }
                        },
                            categories.map(category =>
                                e('button', {
                                    key: category.id,
                                    className: 'category-card',
                                    onClick: () => setSelectedCategory(category),
                                    style: {
                                        padding: 'var(--spacing-xl)',
                                        background: 'var(--bg-secondary)',
                                        border: '2px solid var(--border-color)',
                                        borderRadius: 'var(--radius-lg)',
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                        transition: 'all 0.2s ease'
                                    }
                                },
                                    e('div', {
                                        style: {
                                            fontSize: '3rem',
                                            marginBottom: 'var(--spacing-md)'
                                        }
                                    }, category.icon),
                                    e('h3', {
                                        style: {
                                            fontSize: 'var(--font-size-xl)',
                                            fontWeight: 'var(--font-weight-semibold)',
                                            marginBottom: 'var(--spacing-sm)'
                                        }
                                    }, category.title),
                                    e('p', {
                                        style: {
                                            fontSize: 'var(--font-size-sm)',
                                            color: 'var(--text-secondary)'
                                        }
                                    }, `${category.sections.length} sections`)
                                )
                            )
                        )
                )
            )
        );
    };
    
    console.log('Content module loaded with React components');
})();
