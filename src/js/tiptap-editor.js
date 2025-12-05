import { Editor } from '@tiptap/core';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Underline from '@tiptap/extension-underline';
import Strike from '@tiptap/extension-strike';
import Heading from '@tiptap/extension-heading';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from '@tiptap/extension-list-item';
import Blockquote from '@tiptap/extension-blockquote';
import Code from '@tiptap/extension-code';
import CodeBlock from '@tiptap/extension-code-block';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import HorizontalRule from '@tiptap/extension-horizontal-rule';
import History from '@tiptap/extension-history';
import '../css/tiptap-editor.css';

class TiptapACFField {
  constructor() {
    this.editors = {};
    this.init();
  }

  init() {
    if (typeof acf === 'undefined') {
      return;
    }

    acf.addAction('ready_field/type=tiptap', (field) => {
      this.initializeField(field);
    });

    acf.addAction('append_field/type=tiptap', (field) => {
      this.initializeField(field);
    });
  }

  initializeField(field) {
    const $field = jQuery(field.$el);
    const $container = $field.find('.acf-tiptap-editor-container');
    const $input = $field.find('.acf-tiptap-editor-field');

    if (!$container.length || !$input.length) {
      return;
    }

    const fieldId = $input.attr('id');

    if (this.editors[fieldId]) {
      return;
    }

    const toolbar = JSON.parse($input.attr('data-toolbar') || '[]');
    const height = parseInt($input.attr('data-height') || 400);
    const initialContent = $input.val();

    const editor = this.createEditor($container[0], toolbar, height, initialContent, (content) => {
      $input.val(content);
      $input.trigger('change');
    });

    this.editors[fieldId] = editor;

    acf.addAction('remove_field/type=tiptap', () => {
      if (this.editors[fieldId]) {
        this.editors[fieldId].destroy();
        delete this.editors[fieldId];
      }
    });
  }

  createEditor(element, toolbar, height, initialContent, onChange) {
    const extensions = [
      Document,
      Paragraph,
      Text,
    ];

    if (toolbar.includes('bold')) extensions.push(Bold);
    if (toolbar.includes('italic')) extensions.push(Italic);
    if (toolbar.includes('underline')) extensions.push(Underline);
    if (toolbar.includes('strike')) extensions.push(Strike);
    if (toolbar.includes('heading')) extensions.push(Heading.configure({ levels: [1, 2, 3, 4, 5, 6] }));
    if (toolbar.includes('bulletList')) extensions.push(BulletList);
    if (toolbar.includes('orderedList')) extensions.push(OrderedList);
    if (toolbar.includes('bulletList') || toolbar.includes('orderedList')) extensions.push(ListItem);
    if (toolbar.includes('blockquote')) extensions.push(Blockquote);
    if (toolbar.includes('code')) extensions.push(Code);
    if (toolbar.includes('codeBlock')) extensions.push(CodeBlock);
    if (toolbar.includes('link')) {
      extensions.push(Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      }));
    }
    if (toolbar.includes('image')) extensions.push(Image);
    if (toolbar.includes('horizontalRule')) extensions.push(HorizontalRule);
    if (toolbar.includes('undo') || toolbar.includes('redo')) extensions.push(History);

    const toolbarHTML = this.createToolbar(toolbar);
    element.innerHTML = `
      <div class="tiptap-toolbar">${toolbarHTML}</div>
      <div class="tiptap-editor" style="min-height: ${height}px;"></div>
    `;

    const editorElement = element.querySelector('.tiptap-editor');

    const editor = new Editor({
      element: editorElement,
      extensions: extensions,
      content: initialContent || '',
      onUpdate: ({ editor }) => {
        const html = editor.getHTML();
        onChange(html);
      },
    });

    this.attachToolbarEvents(element, editor, toolbar);

    return editor;
  }

  createToolbar(toolbar) {
    const buttons = [];

    if (toolbar.includes('bold')) {
      buttons.push('<button type="button" data-action="bold" title="Bold"><strong>B</strong></button>');
    }
    if (toolbar.includes('italic')) {
      buttons.push('<button type="button" data-action="italic" title="Italic"><em>I</em></button>');
    }
    if (toolbar.includes('underline')) {
      buttons.push('<button type="button" data-action="underline" title="Underline"><u>U</u></button>');
    }
    if (toolbar.includes('strike')) {
      buttons.push('<button type="button" data-action="strike" title="Strikethrough"><s>S</s></button>');
    }

    if (toolbar.includes('heading')) {
      buttons.push('<select data-action="heading" title="Heading"><option value="">Paragraph</option><option value="1">Heading 1</option><option value="2">Heading 2</option><option value="3">Heading 3</option><option value="4">Heading 4</option><option value="5">Heading 5</option><option value="6">Heading 6</option></select>');
    }

    if (toolbar.includes('bulletList')) {
      buttons.push('<button type="button" data-action="bulletList" title="Bullet List">• List</button>');
    }
    if (toolbar.includes('orderedList')) {
      buttons.push('<button type="button" data-action="orderedList" title="Numbered List">1. List</button>');
    }
    if (toolbar.includes('blockquote')) {
      buttons.push('<button type="button" data-action="blockquote" title="Blockquote">" Quote</button>');
    }
    if (toolbar.includes('code')) {
      buttons.push('<button type="button" data-action="code" title="Inline Code">&lt;/&gt;</button>');
    }
    if (toolbar.includes('codeBlock')) {
      buttons.push('<button type="button" data-action="codeBlock" title="Code Block">{ }</button>');
    }
    if (toolbar.includes('link')) {
      buttons.push('<button type="button" data-action="link" title="Link">🔗</button>');
    }
    if (toolbar.includes('image')) {
      buttons.push('<button type="button" data-action="image" title="Image">🖼</button>');
    }
    if (toolbar.includes('horizontalRule')) {
      buttons.push('<button type="button" data-action="horizontalRule" title="Horizontal Rule">—</button>');
    }
    if (toolbar.includes('undo')) {
      buttons.push('<button type="button" data-action="undo" title="Undo">↶</button>');
    }
    if (toolbar.includes('redo')) {
      buttons.push('<button type="button" data-action="redo" title="Redo">↷</button>');
    }

    return buttons.join('');
  }

  attachToolbarEvents(container, editor, toolbar) {
    const toolbarElement = container.querySelector('.tiptap-toolbar');

    toolbarElement.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;

      e.preventDefault();
      const action = button.getAttribute('data-action');

      switch (action) {
        case 'bold':
          editor.chain().focus().toggleBold().run();
          break;
        case 'italic':
          editor.chain().focus().toggleItalic().run();
          break;
        case 'underline':
          editor.chain().focus().toggleUnderline().run();
          break;
        case 'strike':
          editor.chain().focus().toggleStrike().run();
          break;
        case 'bulletList':
          editor.chain().focus().toggleBulletList().run();
          break;
        case 'orderedList':
          editor.chain().focus().toggleOrderedList().run();
          break;
        case 'blockquote':
          editor.chain().focus().toggleBlockquote().run();
          break;
        case 'code':
          editor.chain().focus().toggleCode().run();
          break;
        case 'codeBlock':
          editor.chain().focus().toggleCodeBlock().run();
          break;
        case 'link':
          this.handleLinkAction(editor);
          break;
        case 'image':
          this.handleImageAction(editor);
          break;
        case 'horizontalRule':
          editor.chain().focus().setHorizontalRule().run();
          break;
        case 'undo':
          editor.chain().focus().undo().run();
          break;
        case 'redo':
          editor.chain().focus().redo().run();
          break;
      }

      this.updateToolbarState(container, editor, toolbar);
    });

    toolbarElement.addEventListener('change', (e) => {
      const select = e.target.closest('select');
      if (!select) return;

      const action = select.getAttribute('data-action');

      if (action === 'heading') {
        const level = parseInt(select.value);
        if (level) {
          editor.chain().focus().setHeading({ level }).run();
        } else {
          editor.chain().focus().setParagraph().run();
        }
      }

      this.updateToolbarState(container, editor, toolbar);
    });

    editor.on('selectionUpdate', () => {
      this.updateToolbarState(container, editor, toolbar);
    });
  }

  handleLinkAction(editor) {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL:', previousUrl);

    if (url === null) {
      return;
    }

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }

  handleImageAction(editor) {
    const url = window.prompt('Enter image URL:');

    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }

  updateToolbarState(container, editor, toolbar) {
    const toolbarElement = container.querySelector('.tiptap-toolbar');

    toolbar.forEach(action => {
      const button = toolbarElement.querySelector(`[data-action="${action}"]`);
      if (!button) return;

      if (button.tagName === 'BUTTON') {
        button.classList.toggle('is-active', editor.isActive(action));
      }
    });

    const headingSelect = toolbarElement.querySelector('[data-action="heading"]');
    if (headingSelect) {
      let selectedValue = '';
      for (let i = 1; i <= 6; i++) {
        if (editor.isActive('heading', { level: i })) {
          selectedValue = i.toString();
          break;
        }
      }
      headingSelect.value = selectedValue;
    }
  }
}

if (typeof jQuery !== 'undefined') {
  jQuery(document).ready(() => {
    new TiptapACFField();
  });
}
