import { Box, Stack, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import TitleHeader from '../../../components/component/header/TitleHeader';
import TableWrapper from '../../../components/atom/table/TableWrapper';
import { getStatusStyle } from '../../../components/atom/statusColor/StatusColor';
import SelectOpt from '../../../components/atom/selectopt/SelectOpt';
import { directorService } from '../../../services/director/directorService';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';

const RejectedCandidatePage = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [candidatePage, setCandidatePage] = useState(1);
  const [candidatePageSize, setCandidatePageSize] = useState(10);
  const [selectedInstitute, setSelectedInstitute] = useState();
  const [selectedCourse, setSelectedCourse] = useState();
  const [selectedSummaryCourse, setSelectedSummaryCourse] = useState();
  const [mappedCourseList, setMappedCourseList] = useState([]);
  const [selectedCandidateInstitute, setSelectedCandidateInstitute] =
    useState();

  const {
    getRejectedCandidatesApi,
    getRejectedInstitutesApi,
    rejectedInstitutesResponse,
    rejectedCandidatesResponse,
    getDropdownInstituteListApi,
    dropdownInstituteList,
    getCoursesByInstituteApi,
    coursesByInstituteResponse,
    coursesByInstituteLoading,
    dropdownInstituteListLoading,
    rejectedCandidatesLoading,
    rejectedInstitutesLoading,
  } = directorService();

  const mappedInstituteList = Array.isArray(dropdownInstituteList)
    ? dropdownInstituteList?.map((item: any) => ({
        ...item,
        stream_name: item?.institute_name,
      }))
    : [];

  const columns = [
    {
      header: 'Institute',
      accessorFn: (row: any) => row?.institute_name ?? '-',
    },
    {
      header: 'Course',
      accessorKey: 'courseName',
      accessorFn: (row: any) => row?.course_name ?? '-',
    },
    {
      header: 'Total Candidates',
      accessorFn: (row: any) => row?.total_candidates ?? '-',
    },
    { header: 'Approved', accessorFn: (row: any) => row?.recommended ?? '-' },
    {
      header: 'Rejected',
      accessorFn: (row: any) => row?.not_recommended ?? '-',
    },
    {
      header: 'Pending',
      accessorFn: (row: any) => row?.pending ?? '-',
    },
    {
      header: 'Date',
      accessorKey: 'rejectionDate',
      sortingFn: 'dateSorting',
      accessorFn: (row: any) =>
        new Date(row?.rejectionDate).toLocaleDateString('en-GB').replace(/\//g, '-') ?? '-',
    },
  ];

  const rejectedColumns = [
    {
      header: 'Name',
      accessorFn: (row: any) => row?.candidate_name ?? '-',
    },
    {
      header: 'Roll Number',
      accessorKey: 'name',
      accessorFn: (row: any) => row?.roll ?? '-',
    },
    {
      header: 'Institute',
      accessorFn: (row: any) => row?.institute_name ?? '-',
    },
    { header: 'Course', accessorFn: (row: any) => row?.course_name ?? '-' },
    {
      header: 'SO Approval Status',
      accessorFn: (row: any) => row?.so_status ?? '-',
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
    {
      header: 'RO Approval Status',
      accessorFn: (row: any) => row?.ro_status ?? '-',
      Cell: ({ cell }: any) => (
        <div style={getStatusStyle(cell.getValue())}>{cell.getValue()}</div>
      ),
    },
  ];

  const candidateData1 = useMemo(() => {
    return rejectedCandidatesResponse.data;
  }, [rejectedCandidatesResponse]);

  // rejectedInstitutesResponse
  const candidateData = useMemo(() => {
    return rejectedInstitutesResponse.data;
  }, [rejectedInstitutesResponse]);

  useEffect(() => {
    getRejectedInstitutesApi({
      courseId: selectedSummaryCourse || '',
      instituteId: selectedCandidateInstitute || '',
      sort: '',
      page,
      limit: pageSize,
    });
  }, [page, pageSize, selectedSummaryCourse, selectedCandidateInstitute]);

  useEffect(() => {
    getRejectedCandidatesApi({
      courseId: selectedCourse || '',
      instituteId: selectedInstitute || '',
      sort: '',

      page: candidatePage,
      limit: candidatePageSize,
    });
  }, [candidatePage, candidatePageSize, selectedCourse, selectedInstitute]);

  useEffect(() => {
    getDropdownInstituteListApi();
  }, []);

  const handleSummaryInstitute = (event: any) => {
    const value = event.target.value;
    setSelectedCandidateInstitute(value);
    setSelectedSummaryCourse(undefined);

    if (value) {
      getCoursesByInstituteApi({ instituteId: value });
    }
  };

  const handleCandidateInstitute = (event: any) => {
    const value = event.target.value;
    setSelectedInstitute(value);
    setSelectedCourse(undefined);

    if (value) {
      getCoursesByInstituteApi({ instituteId: value });
    }
  };

  useEffect(() => {
    if (coursesByInstituteResponse?.length) {
      const mappedCourses = coursesByInstituteResponse?.map((item: any) => ({
        ...item,
        stream_name: item.course_name,
      }));
      setMappedCourseList(mappedCourses);
    }
  }, [coursesByInstituteResponse]);

  const handleCourseChange = (event: any) => {
    const value = event.target.value;
    setSelectedCourse(value);
  };

  const handleCourseSummary = (event: any) => {
    const value = event.target.value;
    setSelectedSummaryCourse(value);
  };

  useEffect(() => {
    setMappedCourseList([]);
  }, [selectedInstitute, selectedCandidateInstitute]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <>
        <TitleHeader
          breadcrumbData={[
            { title: 'Dashboard', link: '/' },
            {
              title: 'Rejected Candidates',
              link: '/rejected-candidates',
            },
          ]}
          title="Rejected Candidates"
          showYearOption={false}
          showBtn={false}
          btnVariant={'contained'}
          sx={{
            backgroundColor: '##3F41D1',
            color: '#FFFFFF',
            width: '146px',
            boxShadow: 'none',
            border: '1px solid 3F41D1',
            borderRadius: '8px',
            textTransform: 'none',
          }}
        />

        {(rejectedCandidatesLoading ||
          rejectedInstitutesLoading ||
          coursesByInstituteLoading ||
          dropdownInstituteListLoading) && <FullScreenLoader />}
        <Box>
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
            <Box mb={2} sx={{ width: 'auto' }}>
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Candidates
              </Typography>
              <Typography
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  textAlign: 'left',
                  color: '#666666',
                }}
              >
                View Rejected Candidates list
              </Typography>
            </Box>

            <Stack
              sx={{ flexGrow: 1 }}
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="end"
            >
              <Stack direction="row" spacing={1}>
                <SelectOpt
                  title="All Course"
                  onChange={handleCourseSummary}
                  listArray={mappedCourseList}
                  value={selectedSummaryCourse}
                />
              </Stack>

              <Stack direction="row" spacing={1}>
                <SelectOpt
                  title="Institute Name"
                  onChange={handleSummaryInstitute}
                  listArray={mappedInstituteList}
                  value={selectedCandidateInstitute}
                />
              </Stack>
            </Stack>
          </Stack>
        </Box>

        <TableWrapper
          data={candidateData}
          columns={columns}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          handlePageChange={(newPage: number) => {
            setPage(newPage);
          }}
          totalCount={rejectedInstitutesResponse?.totalCourses}
        />
        <Box mt={2}>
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
            <Box mb={2} sx={{ width: 'auto' }}>
              <Typography
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  textAlign: 'left',
                }}
              >
                Candidates
              </Typography>
              <Typography
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  textAlign: 'left',
                  color: '#666666',
                }}
              >
                View Rejected Candidates list
              </Typography>
            </Box>

            <Stack
              sx={{ flexGrow: 1 }}
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="end"
            >
              <Stack direction="row" spacing={1}>
                <SelectOpt
                  title="All Course"
                  onChange={handleCourseChange}
                  listArray={mappedCourseList}
                  value={selectedCourse}
                />
              </Stack>

              <Stack direction="row" spacing={1}>
                <SelectOpt
                  title="Institute Name"
                  onChange={handleCandidateInstitute}
                  listArray={mappedInstituteList}
                  value={selectedInstitute}
                />
              </Stack>
            </Stack>
          </Stack>
        </Box>
        <TableWrapper
          data={candidateData1}
          columns={rejectedColumns}
          page={candidatePage}
          pageSize={candidatePageSize}
          setPage={setCandidatePage}
          setPageSize={setCandidatePageSize}
          handlePageChange={(newPage: number) => {
            setCandidatePage(newPage);
          }}
          totalCount={rejectedCandidatesResponse?.totalCandidates}
        />
      </>
    </Box>
  );
};
export default RejectedCandidatePage;
