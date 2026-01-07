import { useState, useEffect } from 'react';
import {
  Tabs,
  Tab,

} from '@mui/material';
import TitleHeader from '../../../components/component/header/TitleHeader';

import FullScreenLoader from '../../../components/loader/FullScreenLoader';

import { NotRecommend } from './NotRecommend';

const ReportPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [_, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleTabChange = (_: any, newValue: number) => {
    setTabValue(newValue);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let mockData: any[] = [];

        switch (tabValue) {
          case 0:
            mockData = [
              {
                candidate_name: 'Rahul Sharma',
                institute_name: 'ABC Institute',
                rollNo: 'CAP1234',
                city: 'Pune',
                stream: 'Engineering',
                amountPaid: '15000',
                paymentDate: '2025-06-01',
              },
              {
                candidate_name: 'Priya Desai',
                institute_name: 'XYZ College',
                rollNo: 'CAP5678',
                city: 'Mumbai',
                stream: 'Pharmacy',
                amountPaid: '18000',
                paymentDate: '2025-06-03',
              },
            ];
            break;

          default:
            mockData = [];
        }
        setData(mockData);
      } catch (error) {
        console.error('Error fetching report data:', error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tabValue]);

  return (
    <>
      <TitleHeader
        breadcrumbData={[
          { title: 'Dashboard', link: '/' },
          { title: 'Reports', link: '/reports' },
        ]}
        title="Reports"
        showYearOption={false}
      />
      {loading && <FullScreenLoader />}

      <Tabs value={tabValue} onChange={handleTabChange} sx={{ mt: 2 }}>
        <Tab label="Not Recommended Candidate List" />
        <Tab label="Institute Summary Proforma A" />
        <Tab label="Proforma B" />
        <Tab label="Proposal Submitted List" />
        <Tab label="Student Status Report" />
        <Tab label="Verification Report- SO" />
        <Tab label="Pending Approval Report" />
      </Tabs>
      {tabValue === 0 && <NotRecommend />}
   
    </>
  );
};

export default ReportPage;
