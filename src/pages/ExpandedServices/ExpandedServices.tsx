import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Container,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import {
  Assessment,
  Assignment,
  AttachMoney,
  Business,
  DirectionsCar,
  IntegrationInstructions,
  Nature,
  Person,
  Policy,
  SafetyDivider,
  Security,
  Warning,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ExpandedServices: React.FC = () => {
  const services = [
    {
      title: 'Self-Insured Claims Management',
      icon: <Security />,
      description:
        'Merge historical self-administered claim data with current claim financials to enhance the statistical accuracy of your risk program analytics.',
      features: [
        'Adding notes, photographic images, and relevant documentation to self-handled general liability claims',
        'Managing all relevant employee, accident, and vehicle information for auto liability claims',
        'Tracking subrogation applicability for all self-insured claims',
      ],
    },
    {
      title: 'Incident and First Report of Injury (FROI) Management',
      icon: <Assignment />,
      description:
        'Electronically transmit FROIs directly into Gallagher Bassett claim adjudication systems and manage all relevant accident and employment information.',
      features: [
        'Adding notes, photographic images, and relevant documentation',
        'Tracking investigative findings',
        'Noting corrective action recommendations, tasks, and completion dates',
      ],
    },
    {
      title: 'Life Safety Audits',
      icon: <SafetyDivider />,
      description:
        'Ensure facilities comply with NFPA® 101, applicable build codes, and local ordinances by simplifying the management of life safety audits.',
      features: [
        'Tracking audit timeline completion dates and remediation task completions',
        'Merging audit data, accident histories, and applicable claim data',
        'Implementing audit process improvements',
      ],
    },
    {
      title: 'Environmental Health & Safety Management',
      icon: <Nature />,
      description:
        'Fingertip access to diverse EHS information sets for a full view of program performance in one place.',
      features: [
        'Generating OSHA 300 and 300A logs',
        'Uploading historical air emission and ambient air quality readings',
        'Tracking property, chemical, and biological hazard safety audit results',
        'Consolidating environmental spill data sets',
        'Reviewing training completion certifications',
      ],
    },
    {
      title: 'Property Management',
      icon: <Business />,
      description:
        'Centralizes property management data for more effective collection strategies and better performance analysis.',
      features: [
        'Building construction class codes, occupancy types, and square footage',
        'Payroll dollars, fleet classification types, and business use classes',
      ],
    },
    {
      title: 'OSHA Management',
      icon: <Warning />,
      description:
        'Track OSHA recordable incidents with integrated adjudication data for compliance.',
      features: [
        'Automatically generate Forms 300 and 300A',
        'Track disability dates, OSHA codes, and recordability criteria',
        'Add accident detail notes and treatment information',
        'Track number of lost workdays',
      ],
    },
    {
      title: 'Anonymous Data Portal',
      icon: <Person />,
      description:
        'Real-time input portal for risk management program data and documentation.',
      features: [
        'Tablet-based survey audit data management forms',
        'Remote COPE data entry for policy renewal and appraisal',
        'Uploading photographic evidence and accident observations',
        'Reporting investigative root cause details remotely',
      ],
    },
    {
      title: 'Policy Administration',
      icon: <Policy />,
      description:
        'Comprehensive policy management at both aggregate and individual levels.',
      features: [
        'Review coverage details and identify potential gaps',
        'Manage counterparty exposures',
        'Manage premiums, deductibles, and fees',
        'Track insureds, companies, and exclusions',
        'Check policy erosion with integrated claims data',
      ],
    },
    {
      title: 'Fleet Management',
      icon: <DirectionsCar />,
      description: 'Streamlines fleet management information in a single tool.',
      features: [
        'Managing vehicle information, compliance, and maintenance',
        'Tracking driver details, repairs, and accident histories',
      ],
    },
    {
      title: 'Enterprise Risk Management (ERM)',
      icon: <Assessment />,
      description:
        'Access to diverse information sets for improved productivity and agility.',
      features: [
        'Flowchart risk processes and interdependencies',
        'Define governance activities',
        'Monitor follow-up tasks and model changes',
        'Manage ownership and appetite data',
        'Track velocity and vulnerability ratings',
        'Edit action plans',
      ],
    },
    {
      title: 'Additional Integrations and Configurations',
      icon: <IntegrationInstructions />,
      description:
        'Comprehensive integration capabilities for enhanced data management.',
      features: [
        'Merge historical claim data with current claim financials',
        'Upload policy data for erosion statistics',
        'Incorporate STD, LTD, and FMLA information',
        'Consolidate product recall and environmental spill data',
        'Upload photos, videos, notes, and interviews',
        'Attach Word, Excel, and other documentation',
        'Store policy documents',
        'Manage OSHA historical logs',
      ],
    },
    {
      title: 'Cost of Risk Allocation Management',
      icon: <AttachMoney />,
      description: 'Analyze custom metrics for comprehensive risk assessment.',
      features: [
        'Per-claim charges over thresholds',
        'Return-to-work statistics and PPO utilization',
        'OSHA totals and insurance premium dollars',
        'Headcount, sales, and miles driven',
      ],
    },
  ];

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Typography
            variant="h2"
            component="h1"
            align="center"
            gutterBottom
            sx={{
              color: '#005984',
              fontWeight: 700,
              mb: 2,
            }}
          >
            Luminos Expanded Services
          </Typography>

          <Typography
            variant="h5"
            align="center"
            sx={{
              color: '#666666',
              mb: 6,
              maxWidth: 800,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Extended RMIS platform functionality and holistic program management
            through comprehensive bolt-on feature-sets and industry-specific
            packages.
          </Typography>
        </motion.div>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 4,
          }}
        >
          {services.map((service, index) => (
            <Box
              key={index}
              sx={{
                flex: '1 1 350px',
                maxWidth: {
                  xs: '100%',
                  md: 'calc(50% - 16px)',
                  lg: 'calc(33.333% - 16px)',
                },
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: '#faa61a',
                          borderRadius: '50%',
                          p: 1,
                          mr: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {React.cloneElement(service.icon, {
                          sx: { color: '#ffffff', fontSize: 28 },
                        })}
                      </Box>
                      <Typography
                        variant="h6"
                        component="h2"
                        sx={{
                          color: '#005984',
                          fontWeight: 600,
                        }}
                      >
                        {service.title}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666666',
                        mb: 3,
                        lineHeight: 1.6,
                      }}
                    >
                      {service.description}
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: '#005984',
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      Key Features:
                    </Typography>

                    <List dense sx={{ p: 0 }}>
                      {service.features.map((feature, featureIndex) => (
                        <ListItem
                          key={featureIndex}
                          sx={{
                            px: 0,
                            py: 0.5,
                          }}
                        >
                          <ListItemIcon
                            sx={{
                              minWidth: 20,
                              color: '#faa61a',
                            }}
                          >
                            <Box
                              sx={{
                                width: 6,
                                height: 6,
                                borderRadius: '50%',
                                backgroundColor: '#faa61a',
                              }}
                            />
                          </ListItemIcon>
                          <ListItemText
                            primary={feature}
                            sx={{
                              '& .MuiListItemText-primary': {
                                fontSize: '0.875rem',
                                color: '#666666',
                                lineHeight: 1.4,
                              },
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </motion.div>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default ExpandedServices;
