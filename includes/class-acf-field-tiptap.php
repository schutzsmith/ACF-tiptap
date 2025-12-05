<?php

if (!defined('ABSPATH')) {
    exit;
}

class acf_field_tiptap extends acf_field {

    public function __construct() {
        $this->name = 'tiptap';
        $this->label = __('Tiptap Editor', 'acf-tiptap-editor');
        $this->category = 'content';
        $this->defaults = array(
            'default_value' => '',
            'toolbar' => array(
                'bold',
                'italic',
                'underline',
                'strike',
                'heading',
                'bulletList',
                'orderedList',
                'blockquote',
                'code',
                'link',
                'image',
                'undo',
                'redo',
            ),
            'height' => 400,
        );

        parent::__construct();
    }

    public function render_field_settings($field) {
        acf_render_field_setting($field, array(
            'label' => __('Default Value', 'acf-tiptap-editor'),
            'instructions' => __('Enter the default value', 'acf-tiptap-editor'),
            'type' => 'textarea',
            'name' => 'default_value',
        ));

        acf_render_field_setting($field, array(
            'label' => __('Toolbar', 'acf-tiptap-editor'),
            'instructions' => __('Select which toolbar buttons to show', 'acf-tiptap-editor'),
            'type' => 'checkbox',
            'name' => 'toolbar',
            'choices' => array(
                'bold' => __('Bold', 'acf-tiptap-editor'),
                'italic' => __('Italic', 'acf-tiptap-editor'),
                'underline' => __('Underline', 'acf-tiptap-editor'),
                'strike' => __('Strikethrough', 'acf-tiptap-editor'),
                'heading' => __('Headings', 'acf-tiptap-editor'),
                'bulletList' => __('Bullet List', 'acf-tiptap-editor'),
                'orderedList' => __('Numbered List', 'acf-tiptap-editor'),
                'blockquote' => __('Blockquote', 'acf-tiptap-editor'),
                'code' => __('Code', 'acf-tiptap-editor'),
                'codeBlock' => __('Code Block', 'acf-tiptap-editor'),
                'link' => __('Link', 'acf-tiptap-editor'),
                'image' => __('Image', 'acf-tiptap-editor'),
                'horizontalRule' => __('Horizontal Rule', 'acf-tiptap-editor'),
                'undo' => __('Undo', 'acf-tiptap-editor'),
                'redo' => __('Redo', 'acf-tiptap-editor'),
            ),
        ));

        acf_render_field_setting($field, array(
            'label' => __('Editor Height', 'acf-tiptap-editor'),
            'instructions' => __('Height of the editor in pixels', 'acf-tiptap-editor'),
            'type' => 'number',
            'name' => 'height',
            'min' => 200,
            'default_value' => 400,
        ));
    }

    public function render_field($field) {
        $field = array_merge($this->defaults, $field);
        $value = $field['value'];

        if (empty($value) && !empty($field['default_value'])) {
            $value = $field['default_value'];
        }

        $atts = array(
            'id' => $field['id'],
            'class' => 'acf-tiptap-editor-field',
            'name' => $field['name'],
            'data-toolbar' => json_encode($field['toolbar']),
            'data-height' => $field['height'],
        );

        echo '<div class="acf-tiptap-editor-wrapper">';
        echo '<input type="hidden" ' . acf_esc_attrs($atts) . ' value="' . esc_attr($value) . '" />';
        echo '<div class="acf-tiptap-editor-container" data-field-id="' . esc_attr($field['id']) . '"></div>';
        echo '</div>';
    }

    public function format_value($value, $post_id, $field) {
        return $value;
    }

    public function validate_value($valid, $value, $field, $input) {
        if (!$valid) {
            return $valid;
        }

        if ($field['required'] && empty($value)) {
            return __('This field is required', 'acf-tiptap-editor');
        }

        return $valid;
    }
}

acf_register_field_type('acf_field_tiptap');
