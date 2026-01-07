import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

interface TabItem {
    label: string;
    value: string;
    content: React.ReactNode;
}

interface CustomTabsProps {
    tabs: TabItem[];
    initialValue?: string;
}

const CustomTabs: React.FC<CustomTabsProps> = ({ tabs, initialValue = '1' }) => {
    const [value, setValue] = React.useState(initialValue);

    const handleChange = (newValue: any) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: '100%', typography: 'body1' }}>
            <TabContext value={value} >
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={handleChange} aria-label="custom tabs">
                        {tabs?.map((tab) => (
                            <Tab key={tab.value} label={tab.label} value={tab.value} />
                        ))}
                    </TabList>
                </Box>
                {tabs?.map((tab) => (
                    <TabPanel key={tab.value} value={tab.value} sx={{ padding: "10px 0" }}>
                        {tab.content}
                    </TabPanel>
                ))}
            </TabContext>
        </Box>
    );
};

export default CustomTabs;
