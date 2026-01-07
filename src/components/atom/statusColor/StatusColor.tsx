export const getStatusStyle = (status: string) => {
  // Handle 'Pending *' pattern
  if (status?.startsWith('Pending')) {
    return {
      backgroundColor: '#FFFAEB',
      color: '#E2AA04',
      border: '1px solid #E2AA04',
      padding: '4px 8px',
      borderRadius: '6px',
      display: 'inline-block',
    };
  }

  switch (status) {
    case 'Paid':
    case 'Raised':
    case 'Recommended':
    case 'Approved':
    case 'Open':
    case 'Sent to RO':
    case 'Active':
    case 'Submitted':
    case 'Sent to Director':
    case 'Sent to Institute':
      return {
        backgroundColor: '#ECFDF3',
        color: '#099956',
        border: '1px solid #099956',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Pending':
    case 'Pre-Approval':
    case 'In-Progress':
    case 'Applied':
      return {
        backgroundColor: '#FFFAEB',
        color: '#E2AA04',
        border: '1px solid #E2AA04',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Rejected':
    case 'Closed':
    case 'Not Approved':
    case 'Not Recommended':
    case 'Cancelled':
      return {
        backgroundColor: '#FEE2E2',
        color: '#D92D20',
        border: '1px solid #D92D20',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Scheduled':
      return {
        backgroundColor: '#E3F2FD',
        color: '#1976D2',
        border: '1px solid #1976D2',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Conducted':
      return {
        backgroundColor: '#ECFDF3',
        color: '#099956',
        border: '1px solid #099956',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Rescheduled':
      return {
        backgroundColor: '#FFF4E6',
        color: '#F79009',
        border: '1px solid #F79009',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Inactive':
      return {
        backgroundColor: '#FFF0F0',
        color: '#F04438',
        border: '1px solid #F04438',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Reopened':
      return {
        backgroundColor: '#E3F2FD', // light blue background
        color: '#1976D2', // blue text
        border: '1px solid #1976D2',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    default:
      return {
        // background: '#E0E0E0',
        // color: '#424242',

        padding: '4px 8px',
        borderRadius: '4px',
        display: 'inline-block',
      };
  }
};
