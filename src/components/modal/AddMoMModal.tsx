import React, { useState, ChangeEvent, useEffect } from 'react';
import { Box, Typography, Button, Divider, Dialog, DialogTitle, DialogContent, List, ListItem, ListItemText, DialogActions, ListItemButton, Card, CardContent, IconButton } from '@mui/material';
import { Download, Description } from '@mui/icons-material';
import WrapperModal from './WrapperModal';
import DocumentUploader from '../atom/documentUpload/DocumentUploader';
import CustomButton from '../atom/button/CustomButton';
import { DownloadTempIcon } from '../../assets/Sidebar/SidebarIcon';
import { AraSpocService } from '../../services/araSPOC/AraSpocService';
import RichTextEditor from '../component/textEditor/TextEditor';
import FullScreenLoader from '../loader/FullScreenLoader';

interface AddMoMModalProps {
  open: boolean;
  onClose: () => void;
  meetingId: string | null;
}

const AddMoMModal: React.FC<AddMoMModalProps> = ({
  open,
  onClose,
  meetingId,
}) => {
  const { addMomApi, addMomResponse, addMomLoading, getTemplateApi, getTemplateResponse } = AraSpocService();

  const [momText, setMomText] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [momTextError, setMomTextError] = useState<string | null>(null);
  const [openTemplatePopup, setOpenTemplatePopup] = useState(false);
  const [templates, setTemplates] = useState<any[]>([]);

  console.log(getTemplateResponse, "getTemplateResponse")
console.log(templates, "templates")

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles((prev) => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!momText.trim()) {
      setMomTextError('Please enter meeting minutes');
      return;
    }
    setMomTextError(null);

    try {
      const formData = new FormData();
      formData.append('mom', momText);

      uploadedFiles.forEach((file) => {
        formData.append(`documents`, file);
      });

      // Call API
      await addMomApi(formData, meetingId);

      console.log('Response:', addMomResponse);

      // Reset form after success
      setMomText('');
      setUploadedFiles([]);
      onClose();
    } catch (error) {
      console.error('Error submitting MoM:', error);
    }
  };

    useEffect(() => {
      getTemplateApi();
    }, []);

  useEffect(() => {
    if (getTemplateResponse) {

      setTemplates(Array.isArray(getTemplateResponse) ? getTemplateResponse : []);
    }
  }, [getTemplateResponse]);
  
  const handleDownloadTemplate = () => {
    setOpenTemplatePopup(true);
  };

  const handleTemplateClick = async (template: any) => {
    try {

      const fileExtension = template.template_path.split('.').pop() || 'doc';
      const fileName = `${template.template_name}.${fileExtension}`;

      const link = document.createElement("a");
      link.href = template.template_path;
      link.setAttribute("download", fileName);
      link.setAttribute("target", "_blank");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setOpenTemplatePopup(false);
    } catch (error) {
      console.error("Error downloading template:", error);
    }
  };
  

  const handleCancel = () => {
    setMomText('');
    setUploadedFiles([]);
    onClose();
  };

  return (
    <>
    <WrapperModal
      open={open}
      onClose={onClose}
      title="Meeting Minutes"
      subtitle="Record the minutes of the meeting."
      noMarginTop
      showCloseIcon={false}
      headerAction={
        <CustomButton
        name="Download Template"
        startIcon={<DownloadTempIcon />}
        action={handleDownloadTemplate}
        sx={{
          color: "#3F41D1",
          fontSize: "14px",
          fontWeight: "600",
          padding: "8px 16px",
          border: "1px solid #3F41D1",
          borderRadius: "8px",
          textTransform: "none",
          backgroundColor: "transparent",
          height: "34px",
          minWidth: "auto",
          "&:hover": {
            backgroundColor: "#F4F4FF",
          },
        }}
      />
    }
  >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Divider sx={{ borderColor: '#F2F4F7', borderWidth: '1px', mt: 1 }} />
        {addMomLoading && <FullScreenLoader />}
        {/* 
        <TextField
          label="Minutes of Meeting (MoM)*"
          multiline
          rows={6}
          fullWidth
          value={momText}
          onChange={(e) => setMomText(e.target.value)}
          placeholder="Enter meeting minutes here..."
          sx={{
            '& .MuiInputBase-root': {
              borderRadius: '8px',
            },
          }}
        /> */}
        <RichTextEditor
          label="Message"
          value={momText}
          onChange={(e: any) => {
            setMomText(e);
            if (momTextError) setMomTextError(null);
          }}
          height="200px"
          placeholder="Enter meeting minutes here..."
        />

        {/* File uploader */}
        {momTextError && (
          <Typography sx={{ fontSize: '16px', color: 'red' }}>
            {momTextError}
          </Typography>
        )}

        <Box>
          <Typography
            sx={{
              fontSize: '14px',
              fontWeight: '500',
              mb: 1,
              color: '#666666',
            }}
          >
            Attachment (Optional)
          </Typography>
          <DocumentUploader
            title="Upload"
            uploadedFiles={uploadedFiles}
            handleFileUpload={handleFileUpload}
            removeFile={removeFile}
          />
        </Box>

        {/* Action buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
          <Button
            variant="outlined"
            onClick={handleCancel}
            sx={{
              color: '#666666',
              borderColor: '#666666',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              borderRadius: '8px',
              textTransform: 'none',
              height: '40px',
              '&:hover': {
                borderColor: '#666666',
                backgroundColor: '#F5F5F5',
                boxShadow: 'none',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              backgroundColor: '#E697AB',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 24px',
              borderRadius: '8px',
              textTransform: 'none',
              height: '40px',
              '&:hover': {
                backgroundColor: '#D67B9A',
                boxShadow: 'none',
              },
            }}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </WrapperModal>
     {/* Template Selection Popup */}
     <Dialog
        open={openTemplatePopup}
        onClose={() => setOpenTemplatePopup(false)}
        maxWidth="xs"
        fullWidth
        sx={{ zIndex: 1700 }}
      >
        <DialogTitle sx={{ pb: 1, borderBottom: '1px solid #E0E0E0' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Select a Template</Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 3 ,mt:1}}>
          {!Array.isArray(templates) || templates.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Description sx={{ fontSize: 48, color: '#BDBDBD', mb: 2 }} />
              <Typography color="textSecondary">No templates found</Typography>
            </Box>
          ) : (
            <Box sx={{ display: 'grid', gap: 2 }}>
              {templates.map((template) => (
                <Card key={template.id} sx={{ border: '1px solid #E0E0E0', borderRadius: 2, '&:hover': { boxShadow: 2 } }}>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Description sx={{ color: '#3F41D1', fontSize: 32 }} />
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {template.template_name}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 2 }}>
                            <Typography variant="body2" sx={{ color: '#666', backgroundColor: '#F5F5F5', px: 1, py: 0.5, borderRadius: 1 }}>
                              {template.template_type}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#666' }}>
                              {template.template_size}MB
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                      <Button
                        variant="contained"
                        startIcon={<Download />}
                        onClick={() => handleTemplateClick(template)}
                        sx={{
                          backgroundColor: '#3F41D1',
                          '&:hover': { backgroundColor: '#2E2F9E' },
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 500
                        }}
                      >
                        Download
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2, borderTop: '1px solid #E0E0E0' }}>
          <Button 
            onClick={() => setOpenTemplatePopup(false)}
            sx={{ textTransform: 'none', color: '#666' }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
   </>
  );
};

export default AddMoMModal;
