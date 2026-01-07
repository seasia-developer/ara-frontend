import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from '@tiptap/extension-list-item';
import TextAlign from '@tiptap/extension-text-align';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';

import {
  Box,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
} from '@mui/material';

// MUI Icons
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import StrikethroughSIcon from '@mui/icons-material/StrikethroughS';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import CodeIcon from '@mui/icons-material/Code';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import ClearIcon from '@mui/icons-material/Clear';
import TitleIcon from '@mui/icons-material/Title';

interface IRichTextEditorProps {
  label?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  height?: string;
}

const RichTextEditor: React.FC<IRichTextEditorProps> = ({
  label,
  value,
  onChange,
  placeholder = 'Start typing...',
  height = '300px',
}) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: false, // disable built-in to avoid duplicates
        orderedList: false,
        listItem: false,
      }),
      Underline,
      BulletList,
      OrderedList,
      ListItem,
      Placeholder.configure({
        placeholder,
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'], // enable for both
      }),
    ],
    content: value || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const ToolbarButton = ({
    onClick,
    isActive,
    title,
    children,
  }: {
    onClick: () => void;
    isActive?: boolean;
    title: string;
    children: React.ReactNode;
  }) => (
    <Tooltip title={title}>
      <IconButton
        size="small"
        onClick={onClick}
        color={isActive ? 'primary' : 'default'}
      >
        {children}
      </IconButton>
    </Tooltip>
  );

  return (
    <FormControl fullWidth>
      {label && (
        <InputLabel shrink sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
          {label}
        </InputLabel>
      )}
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'grey.300',
          borderRadius: 2,
          bgcolor: 'white',
          '& .tiptap': {
            minHeight: height,
            padding: '12px',
            fontSize: 16,
            outline: 'none',
          },
          '& .tiptap ul': {
            listStyleType: 'disc',
            marginLeft: '1.5rem',
            paddingLeft: '1rem',
          },
          '& .tiptap ol': {
            listStyleType: 'decimal',
            marginLeft: '1.5rem',
            paddingLeft: '1rem',
          },
        }}
      >
        {/* Toolbar */}
        <Box
          sx={{
            borderBottom: '1px solid #ccc',
            px: 1,
            py: 0.5,
            display: 'flex',
            flexWrap: 'wrap',
          }}
        >
          <ToolbarButton
            title="Bold"
            isActive={editor.isActive('bold')}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <FormatBoldIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Italic"
            isActive={editor.isActive('italic')}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <FormatItalicIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Underline"
            isActive={editor.isActive('underline')}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <FormatUnderlinedIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Strike"
            isActive={editor.isActive('strike')}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <StrikethroughSIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Heading"
            isActive={editor.isActive('heading', { level: 2 })}
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
          >
            <TitleIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Bullet List"
            isActive={editor.isActive('bulletList')}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            <FormatListBulletedIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Ordered List"
            isActive={editor.isActive('orderedList')}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <FormatListNumberedIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Quote"
            isActive={editor.isActive('blockquote')}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            <FormatQuoteIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Code Block"
            isActive={editor.isActive('codeBlock')}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          >
            <CodeIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Undo"
            onClick={() => editor.chain().focus().undo().run()}
          >
            <UndoIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Redo"
            onClick={() => editor.chain().focus().redo().run()}
          >
            <RedoIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Clear Formatting"
            onClick={() =>
              editor.chain().focus().clearNodes().unsetAllMarks().run()
            }
          >
            <ClearIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Align Left"
            isActive={editor.isActive({ textAlign: 'left' })}
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
          >
            <FormatAlignLeftIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Align Center"
            isActive={editor.isActive({ textAlign: 'center' })}
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
          >
            <FormatAlignCenterIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Align Right"
            isActive={editor.isActive({ textAlign: 'right' })}
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
          >
            <FormatAlignRightIcon />
          </ToolbarButton>

          <ToolbarButton
            title="Justify"
            isActive={editor.isActive({ textAlign: 'justify' })}
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          >
            <FormatAlignJustifyIcon />
          </ToolbarButton>
        </Box>

        {/* Editor */}
        <EditorContent editor={editor} className="tiptap" />
      </Box>
    </FormControl>
  );
};

export default RichTextEditor;
