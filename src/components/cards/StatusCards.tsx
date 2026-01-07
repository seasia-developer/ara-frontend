// components/StatusCards.tsx
import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  // LinearProgress,
  Stack,
  Divider,
  LinearProgress,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { getUserdetails } from '../../utils/userUtils/userUtils';

interface CardData {
  title?: string;
  value?: string;
  subtitle?: string;
  status?: string;
  icon?: React.ReactNode;
  progress?: number | null;
  sinceLastWeek?: string | null;
  fromLastMonth?: string | null;
  height?: string | number;
  onClick?: () => void;
}

interface StatusCardsProps {
  data: CardData[];
}


const approvedStyle = {
  backgroundColor: '#ECFDF3',
  color: '#099956',
  border: '1px solid #099956',
};

const notRecommendedStyle = {
  backgroundColor: '#FEE2E2', 
  color: '#B91C1C',           
  border: '1px solid #B91C1C',
};

const statusChipStyles: Record<string, any> = {
  'Pending': {
    backgroundColor: '#FFFAEB',
    color: '#DC6803',
    border: '1px solid #DC6803',
  },
  'In Progress': {
    backgroundColor: '#E3F2FD',
    color: '#3F41D1',
    border: '1px solid #3F41D1',
  },
  'Approved': approvedStyle,
  'Recommended': approvedStyle,
  'Paid': approvedStyle,
  'Not Recommended': notRecommendedStyle,
  'Rejected' : notRecommendedStyle,
};

const StatusCards: React.FC<StatusCardsProps> = ({ data }: any) => {
  const theme = useTheme();
  const { role } = getUserdetails();

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        // justifyContent: 'space-between',
        gap: 2,
      }}
    >
      {data?.map((card: any, index: any) => (
        <Card
          key={index}
          onClick={card.onClick}
          sx={{
            flex: {
              xs: '1 1 100%',
              sm:
                role === 'SO' || role === 'RO' || role === 'Director'
                  ? '1 1 calc(25% - 12px)'
                  : '1 1 calc(50% - 8px)',
              md:
                role === 'SO' || role === 'RO' || role === 'Director'
                  ? '1 1 calc(25% - 12px)'
                  : data?.length <= 2
                  ? '1 1 calc(50% - 8px)'
                  : '1 1 calc(33.33% - 10.66px)',
            },
            maxWidth: {
              xs: '100%',
              sm:
                role === 'SO' || role === 'RO' || role === 'Director'
                  ? 'calc(25% - 12px)'
                  : 'calc(50% - 8px)',
              md:
                role === 'SO' || role === 'RO'  || role === 'Director'
                  ? 'calc(25% - 12px)'
                  : data?.length <= 2
                  ? 'calc(50% - 8px)'
                  : 'calc(33.33% - 10.66px)',
            },
            height: card.height ?? 'auto',
            borderRadius: '16px',
            border: '1px solid #E4E7EC',
            boxShadow: 'none',
            cursor: card.onClick ? 'pointer' : 'default',
            // '&:hover': card.onClick ? {
            //   boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            //   transform: 'translateY(-2px)',
            //   transition: 'all 0.2s ease-in-out'
            // } : {},
          }}
        >
          <CardContent sx={{ padding: '20px !important' }}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={1}
            >
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontSize: '14px', fontWeight: 500, color: '#212121' }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{ fontSize: '20px', fontWeight: '700' }}
                  align="left"
                >
                  {card.value.includes('₹') || card.value.includes('%')
                    ? card.value
                    : new Intl.NumberFormat('en-IN').format(
                        parseInt(card.value)
                      )}
                </Typography>
              </Box>
              <Box
                sx={{
                  bgcolor: theme.palette.grey[200],
                  color: theme.palette.text.primary,
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {card.icon}
              </Box>
            </Box>
            {(card.fromLastMonth ||
              card.sinceLastWeek ||
              card.fromYesterday) && (
              <Box mt={0.5}>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  {/* Percentage change badge */}
                  {(card.fromLastMonth ||
                    card.sinceLastWeek ||
                    card.fromYesterday) && (
                    <Typography
                      variant="body2"
                      color={
                        parseInt(
                          card?.fromLastMonth ||
                            card?.sinceLastWeek ||
                            card?.fromYesterday
                        ) > 0
                          ? '#099956'
                          : '#F04438'
                      }
                      sx={{
                        fontWeight: 500,
                        fontSize: '14px',
                        backgroundColor:
                          parseInt(
                            card?.fromLastMonth ||
                              card?.sinceLastWeek ||
                              card?.fromYesterday
                          ) > 0
                            ? '#ECFDF3'
                            : '#FFF0F0',
                        padding: '2px 6px',
                        borderRadius: '7px',
                      }}
                    >
                      {card?.fromLastMonth ||
                        card?.sinceLastWeek ||
                        card?.fromYesterday}
                    </Typography>
                  )}

                  {/* Time label */}
                  <Typography variant="body2" color="text.secondary">
                    {card.fromLastMonth
                      ? 'from last month'
                      : card.fromYesterday
                      ? 'from yesterday'
                      : 'since last week'}
                  </Typography>

                  {/* Active/Inactive indicators */}
                  {(card.activeCount !== undefined ||
                    card.inactiveCount !== undefined) && (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        ml: 2,
                        pl: 5,
                        gap: 3,
                      }}
                    >
                      {/* Active section */}
                      {card.activeCount !== undefined && (
                        <Box sx={{ textAlign: 'center' }}>
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1,
                            }}
                          >
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: '#12B76A',
                              }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              Active
                            </Typography>
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.primary"
                            fontWeight={600}
                            mt={0.5}
                          >
                            {card.activeCount}
                          </Typography>
                        </Box>
                      )}

                      {/* Divider */}
                      <Divider
                        orientation="vertical"
                        flexItem
                        sx={{
                          height: '30px',
                          borderColor: '#e0e0e0',
                        }}
                      />

                      {/* Inactive section */}
                      {card.inactiveCount !== undefined && (
                        <Box sx={{ textAlign: 'center' }}>
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1,
                            }}
                          >
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: '#F04438',
                              }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              Inactive
                            </Typography>
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.primary"
                            fontWeight={600}
                            mt={0.5}
                          >
                            {card.inactiveCount}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  )}
                </Stack>
              </Box>
            )}
            {/* {card.progress !== null && (
              <Box mt={1}>
                <LinearProgress
                  variant="determinate"
                  value={card.progress}
                  color="primary"
                  sx={{ height: 6, borderRadius: 5 }}
                />
              </Box>
            )} */}
            {card.progress !== undefined && (
              <Box mt={1} sx={{ height: 6 }}>
                {card.progress !== null && (
                  <LinearProgress
                    variant="determinate"
                    value={card.progress}
                    color="primary"
                    sx={{ height: 6, borderRadius: 5 }}
                  />
                )}
              </Box>
            )}

            {!card?.sinceLastWeek &&
              !card?.fromLastMonth &&
              card?.subtitle &&
              card?.status && (
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mt={1}
                >
                  <Typography sx={{ fontSize: '12px', color: '#666666' }}>
                    {card.subtitle}
                  </Typography>
                  <Chip
                    label={card.status}
                    size="small"
                    sx={{
                      ...statusChipStyles[card.status],
                      fontWeight: 500,
                      minWidth: '87px',
                      height: '26px',
                      fontSize: '12px',
                      borderRadius: '8px',
                    }}
                  />
                </Box>
              )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default StatusCards;
