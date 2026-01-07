import {
  Box,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Switch,
  Typography,
} from '@mui/material';
import InfoCardWrapper from '../../../components/cards/WrapperCard';
import { useEffect, useState } from 'react';
import { WorkFlowDots } from '../../../assets/Sidebar/SidebarIcon';
import CustomButton from '../../../components/atom/button/CustomButton';
import { WorkingFlowConfigurationService } from '../../../services/adminService/workflowConfigurationService/workflowConfigurationService';
import { getToast } from '../../../components/toastify/Toastify';
import FullScreenLoader from '../../../components/loader/FullScreenLoader';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

interface LevelItem {
  level: number;
  role: string;
  isEnabled: boolean;
}

const WorkflowConfigurationPage = () => {
  const [hearingType, setHearingType] = useState<
    'sequentialVerification' | 'parallelVerification'
  >('sequentialVerification');

  const {
    getWorkflowHierarchyApi,
    getWorkflowHierarchyResponse,
    updateWorkflowConfigurationsApi,
    updateWorkflowConfigurationsLoading,
    getWorkflowHierarchyLoading,
  } = WorkingFlowConfigurationService();
 
  const [levels, setLevels] = useState<LevelItem[]>([]);

  useEffect(() => {
    getWorkflowHierarchyApi();
  }, []);

  useEffect(() => {
    if (getWorkflowHierarchyResponse) {
      const { workflow_type, approval_hierarchy } =
        getWorkflowHierarchyResponse;
      console.log(approval_hierarchy, 'approval_hierarchyapproval_hierarchy');
      // map workflow_type
      setHearingType(
        workflow_type === 'Sequential'
          ? 'sequentialVerification'
          : 'parallelVerification'
      );
      console.log(approval_hierarchy,"approval_hierarchy")
      // map hierarchy
      setLevels(
        approval_hierarchy?.map((item: any) => ({
          level: item.level,
          role: item.role,
          isEnabled: item.isEnabled,
        }))
      );
    }
  }, [getWorkflowHierarchyResponse]);

  // const handleToggle = (index: number) => {
  //   const updated: any = [...levels];
  //   updated[index].isEnabled = !updated[index].isEnabled;
  //   setLevels(updated);
  // };

  const handleToggle = (index: number) => {
    setLevels((prevLevels) =>
      prevLevels.map((item, idx) =>
        idx === index ? { ...item, isEnabled: !item.isEnabled } : item
      )
    );
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) {
      return; // No destination means the item was dropped outside the droppable area
    }

    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;

    if (sourceIndex === destinationIndex) {
      return; // No change if dropped in the same position
    }

    // Reorder the levels array
    setLevels((prevLevels) => {
      const newLevels = [...prevLevels];
      const [movedItem] = newLevels.splice(sourceIndex, 1);
      newLevels.splice(destinationIndex, 0, movedItem);

      // Reassign levels based on new order (1-based indexing)
      return newLevels.map((item, idx) => ({
        ...item,
        level: idx + 1,
      }));
    });
  };

  const handleSave = async () => {
    const payload = {
      type:
        hearingType === 'sequentialVerification' ? 'Sequential' : 'Parallel',
      hierarchy: levels.map(({ role, level, isEnabled }: any) => ({
        role,
        level,
        isEnabled,
      })),
    };
    await updateWorkflowConfigurationsApi(payload)
      .then((data: any) => {
        if (data?.success) {
          getToast(data?.message, 'success');
          getWorkflowHierarchyApi();
        }
      })
      .catch((err: any) => {
        console.error(err);
      });
  };

  const handleReset = async () => {
    const payload = {
      type:
        hearingType === 'sequentialVerification' ? 'Sequential' : 'Parallel',
      isReset: true,
    };
    await updateWorkflowConfigurationsApi(payload)
      .then((data: any) => {
        if (data?.success) {
          getToast(data?.message, 'success');
          getWorkflowHierarchyApi();
        }
      })
      .catch((err: any) => {
        console.error(err);
      });
  };

  return (
    <>
    {updateWorkflowConfigurationsLoading && <FullScreenLoader/>}
    {getWorkflowHierarchyLoading && <FullScreenLoader/>}
    
      <Box sx={{ width: '100%', gap: '24px' }}>
        <InfoCardWrapper
          title="Workflow Type"
          subtitle="Configure whether verification happens in sequence or in parallel"
          showDivider={false}
          dividerSx={{ my: 2, borderColor: '#E2E2E2' }}
          titleProps={{
            sx: { color: '##212121', fontSize: '16px', fontWeight: '600' },
          }}
          subtitleProps={{
            sx: { color: '#666666', fontSize: '14px', fontWeight: '400' },
          }}
          cardSx={{
            borderRadius: '16px',
            padding: '20px',
            width: '100%',
            height: '100%',
            boxShadow: 'none',
            border: '1px solid #E4E7EC',
          }}
        >
          <RadioGroup
            row
            value={hearingType}
            onChange={(e) =>
              setHearingType(
                e.target.value as
                  | 'sequentialVerification'
                  | 'parallelVerification'
              )
            }
            sx={{ flex: '0 0 100%' }}
          >
            <FormControlLabel
              value="sequentialVerification"
              control={<Radio color="primary" />}
              label="Sequential Verification"
            />
            <FormControlLabel
              value="parallelVerification"
              control={<Radio color="primary" />}
              label="Parallel Verification"
            />
          </RadioGroup>
        </InfoCardWrapper>
      </Box>

      <Box sx={{ width: '100%', gap: '24px', mt: 2 }}>
        <InfoCardWrapper
          title="Approval Hierarchy"
          subtitle="Set the hierarchy for approval between the roles. Drag to reorder."
          showDivider={false}
          dividerSx={{ my: 2, borderColor: '#E2E2E2' }}
          titleProps={{
            sx: { color: '##212121', fontSize: '18px', fontWeight: '600' },
          }}
          subtitleProps={{
            sx: { color: '#666666', fontSize: '14px', fontWeight: '400' },
          }}
          cardSx={{
            borderRadius: '8px',
            padding: '20px',
            width: '100%',
            height: '100%',
            boxShadow: 'none',
            border: '1px solid #E4E7EC',
          }}
        >
          <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="levels">
                {(provided) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    sx={{ width: '100%', mt: '20px' }}
                  >
                    {levels?.map((item: any, index: any) => (
                      <Draggable
                        key={item.role}
                        draggableId={item.role}
                        index={index}
                      >
                        {(provided) => (
                          <Paper
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                    {...provided.dragHandleProps}
                            elevation={0}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              p: 2,
                              mb: 2,
                              borderRadius: 2,
                              border: '1px solid #eee',
                            }}
                          >
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                              }}
                            >
                              <WorkFlowDots {...provided.dragHandleProps} />
                              <Box>
                                <Typography
                                  fontWeight={500}
                                  fontSize={14}
                                  color="#212121"
                                >
                                  Level {item.level}
                                </Typography>
                                <Typography
                                  color="#666666"
                                  fontSize={12}
                                  fontWeight={400}
                                >
                                  {item.role}
                                </Typography>
                              </Box>
                            </Box>

                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                              }}
                            >
                              <Switch
                                checked={item.isEnabled}
                                onChange={() => handleToggle(index)}
                                sx={{
                                  width: 52,
                                  height: 25,
                                  padding: '2px 4px',
                                  '& .MuiSwitch-switchBase': {
                                    padding: 0,
                                    margin: 0,
                                    transitionDuration: '300ms',
                                    '&.Mui-checked': {
                                      transform: 'translateX(24px)',
                                      color: '#fff',
                                      '& + .MuiSwitch-track': {
                                        backgroundColor: '#3F41D1',
                                        opacity: 1,
                                      },
                                    },
                                  },
                                  '& .MuiSwitch-thumb': {
                                    boxShadow: 'none',
                                    width: 24,
                                    height: 24,
                                    borderRadius: '50%',
                                  },
                                  '& .MuiSwitch-track': {
                                    borderRadius: 50,
                                    backgroundColor: '#BDBDBD',
                                    opacity: 1,
                                  },
                                }}
                              />
                              <Typography
                                fontSize={14}
                                color="#666666"
                                fontWeight={500}
                              >
                                Enabled
                              </Typography>
                            </Box>
                          </Paper>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </DragDropContext>
          </Box>
        </InfoCardWrapper>
        <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
          <CustomButton
            name="Reset To Default Order"
            action={handleReset}
            sx={{
              borderColor: '#C2C2C2',
              color: '#000000',
              textTransform: 'none',
              fontWeight: 500,
              px: 3,
              border: '1px solid #666666',
              borderRadius: '8px',
            }}
            // action={() => setModalSPOCOpen(false)}
          />
          <CustomButton
            variant="contained"
            name="Save Changes"
            action={handleSave}
            sx={{
              backgroundColor: '#E697AB',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              border: '1px solid #E697AB',
              borderRadius: '8px',
              textTransform: 'none',
            }}
          />
        </Box>
      </Box>
    </>
  );
};

export default WorkflowConfigurationPage;