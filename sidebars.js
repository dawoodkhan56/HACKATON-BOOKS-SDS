// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Introduction'
    },
    {
      type: 'doc',
      id: 'why-physical-ai-matters',
      label: 'Why Physical AI Matters'
    },
    {
      type: 'doc',
      id: 'learning-outcomes',
      label: 'Learning Outcomes'
    },
    {
      type: 'category',
      label: 'Module 1 - ROS 2',
      items: [
        {
          type: 'doc',
          id: 'module-1-ros2/index',
          label: 'Module 1 Overview'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Learn about ROS 2 fundamentals for robotic applications.'
      }
    },
    {
      type: 'category',
      label: 'Module 2 - Gazebo & Unity',
      items: [
        {
          type: 'doc',
          id: 'module-2-gazebo-unity/index',
          label: 'Module 2 Overview'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Simulation environments for robotics development.'
      }
    },
    {
      type: 'category',
      label: 'Module 3 - NVIDIA Isaac',
      items: [
        {
          type: 'doc',
          id: 'module-3-nvidia-isaac/index',
          label: 'Module 3 Overview'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'AI-powered robotics with NVIDIA Isaac platform.'
      }
    },
    {
      type: 'category',
      label: 'Module 4 - VLA',
      items: [
        {
          type: 'doc',
          id: 'module-4-vla/index',
          label: 'Module 4 Overview'
        }
      ],
      link: {
        type: 'generated-index',
        description: 'Vision-Language-Action models for embodied intelligence.'
      }
    },
    {
      type: 'doc',
      id: 'weekly-breakdown',
      label: 'Weekly Breakdown'
    },
    {
      type: 'doc',
      id: 'assessments',
      label: 'Assessments'
    },
    {
      type: 'doc',
      id: 'hardware-requirements',
      label: 'Hardware Requirements'
    },
    {
      type: 'doc',
      id: 'capstone-project',
      label: 'Capstone Project'
    },
    {
      type: 'doc',
      id: 'conclusion',
      label: 'Conclusion'
    },
    {
      type: 'doc',
      id: 'glossary',
      label: 'Glossary'
    }
  ],
};

export default sidebars;