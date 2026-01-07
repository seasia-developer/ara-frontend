export const DiscrepancyStyle = (type:any) => {
   switch (type) {
    case 'Nature of Discrepancy':
      return {
        backgroundColor: '#E697AB1A',
        color: '#FF5E87',
        border: '1px solid #E697AB',
        padding: '4px 8px',
        borderRadius: '6px',
        display: 'inline-block',
      };

    case 'Discrepancy Type':
      return {
        backgroundColor: '#3F41D11A',
        color: '#3F41D1',
        border: '1px solid #3F41D1',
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
      };}
};