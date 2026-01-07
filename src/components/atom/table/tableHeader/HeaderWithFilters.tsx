import { Dispatch, SetStateAction } from 'react';
import { Box, Stack, Typography, TextField } from '@mui/material';
import CustomButton from '../../button/CustomButton';
import MultiSelectDropdown from '../../dropDown/MultiSelectDropdown';
import DownloadIconFormatSelect from '../../downloadButton/DownloadIconFormat';
import { FilterIcon, SearchPaymentIcon } from '../../../../assets/Sidebar/SidebarIcon';

type StatusType = 'Pending' | 'Approved' | 'Rejected' | 'All';

interface HeaderWithFiltersProps {
  title?: string;
  filteredDataLength: number;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  filterStatus: StatusType;
  setFilterStatus: Dispatch<SetStateAction<StatusType>>;
  popupOpen: boolean;
  setPopupOpen: Dispatch<SetStateAction<boolean>>;
  anchorRef: any;
  userId?: any;
  debouncedSearch?: any;
  selectedYear?: any;
  onApprove?: any;
  onReject?: any;
  selectedIds?: any;
  downloadOptions?: any;
  courseOptions?: any;
  onCourseChange?: any;
  yearOptions?: any;
  handleYearChange?: any;
  totalStudent?: any;
  selectedCourse?: string | string[];
  setSelectedCourse?: (val: string | string[]) => void;
  selectedFormat?: string;
  setSelectedFormat?: (val: string) => void;
  handleDownload?: (format: string) => void;
}

const HeaderWithFilters = ({
  title,
  search,
  setSearch,
  selectedYear,
  handleYearChange,
  onApprove,
  downloadOptions,
  yearOptions,
  totalStudent,
  selectedFormat,
  setSelectedFormat,
  handleDownload,
  popupOpen,
  setPopupOpen,
  anchorRef,
}: HeaderWithFiltersProps) => {
  const disabled = totalStudent?.ableToSendForVerification == false;

  return (
    <Stack
      direction="row"
      alignItems="center"
      flexWrap="wrap"
      sx={{
        background: '#ffffff',
        padding: '12px 16px',
        border: '1px solid #E4E7EC',
        borderTopLeftRadius: '8px',
        borderTopRightRadius: '8px',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ width: 'auto', alignItems: 'center' }}>
        <Typography
          sx={{
            fontWeight: '600',
            fontSize: 'Typeface/size/Text lg',
            textAlign: 'left',
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            color: '#666666',
            fontSize: '14px',
            fontWeight: '400',
          }}
          variant="body2"
        >
          <strong>{totalStudent?.yetToBeSentForVerificationCount || 0}</strong>{' '}
          out of{' '}
          <strong>
            {totalStudent?.totalCandidatesInActiveAcademicYears || 0} Candidates
          </strong>{' '}
          are yet to be sent for verification.
        </Typography>
      </Box>

      <Stack
        sx={{ flexGrow: 1 }}
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="end"
      >
        <Stack direction="row" spacing={2} ml="auto">
          {!disabled && (
            <CustomButton
              action={() => onApprove()}
              disabled={disabled}
              variant="text"
              sx={{
                color: '#FFFFFF',
                backgroundColor: disabled ? '#BDBDBD' : '#E697AB  ',
                borderRadius: '8px',
                width: '185px',
                height: '40px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'none',
                opacity: 1,
                pointerEvents: disabled ? 'none' : 'auto',
                '&.Mui-disabled': {
                  color: '#FFFFFF',
                  backgroundColor: '#A3A3A3',
                },
              }}
              name="Send for Verification"
            />
          )}
        </Stack>
        <Stack direction="row" spacing={2} ml="auto">
          <TextField
            placeholder="Search by Name and ID..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    mr: 1,
                  }}
                >
                  <SearchPaymentIcon />
                </Box>
              ),
            }}
            sx={{
              width: '288px',
              height: '40px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '400',
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              },
            }}
          />
          <MultiSelectDropdown
            selectedYear={selectedYear}
            handleYearChange={handleYearChange}
            yearOptions={yearOptions}
          />

          <Stack direction="row">
            <DownloadIconFormatSelect
              value={selectedFormat}
              onChange={(e) => {
                const format = e.target.value;
                setSelectedFormat?.(format);
                handleDownload?.(format);
              }}
              listArray={downloadOptions}
              title="Download"
              disabled={
                !totalStudent?.totalCandidatesInActiveAcademicYears ||
                totalStudent?.totalCandidatesInActiveAcademicYears === 0
              }
            />
          </Stack>

          <Box
            ref={anchorRef}
            sx={{
              height: '40px',
              width: '44px',
              padding: '8px 12px',
              backgroundColor: '#F6F6F6',
              border: '1px solid #E0E0E0',
              display: 'flex',
              textAlign: 'center',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              borderRadius: '8px',
            }}
            onClick={() => setPopupOpen?.(!popupOpen)}
          >
            <FilterIcon />
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default HeaderWithFilters;
