# ACF Tiptap Editor

A modern WYSIWYG editor field for Advanced Custom Fields using [tiptap.dev](https://tiptap.dev) - a headless, framework-agnostic rich text editor.

## Features

- 🎨 Modern, clean editor interface
- ⚡ Lightweight and performant
- 🔧 Fully customizable toolbar
- 📝 Rich text formatting options
- 🎯 Seamless ACF integration
- 🎭 Configurable per field

## Toolbar Features

The editor supports the following formatting options:

- **Text Formatting**: Bold, Italic, Underline, Strikethrough
- **Headings**: H1 through H6
- **Lists**: Bullet lists and numbered lists
- **Blockquotes**: For quoted text
- **Code**: Inline code and code blocks
- **Links**: Add and manage hyperlinks
- **Images**: Insert images via URL
- **Horizontal Rules**: Visual separators
- **History**: Undo and Redo

## Requirements

- WordPress 5.8 or higher
- PHP 7.4 or higher
- Advanced Custom Fields (ACF) plugin (Free or Pro)
- Node.js and npm (for development)

## Installation

### From Source

1. Clone this repository into your WordPress plugins directory:
   ```bash
   cd wp-content/plugins
   git clone https://github.com/schutzsmith/ACF-tiptap.git acf-tiptap-editor
   ```

2. Navigate to the plugin directory:
   ```bash
   cd acf-tiptap-editor
   ```

3. Install npm dependencies:
   ```bash
   npm install
   ```

4. Build the assets:
   ```bash
   npm run build
   ```

5. Activate the plugin through the WordPress admin interface.

### Pre-built Plugin

Alternatively, download a pre-built version with all assets already compiled:

1. Download the latest release
2. Upload to your WordPress site
3. Activate the plugin

## Usage

### Creating a Tiptap Field

1. Go to **Custom Fields** in your WordPress admin
2. Create a new field group or edit an existing one
3. Add a new field
4. Select **Tiptap Editor** as the field type
5. Configure the field settings:
   - **Default Value**: Set default content for the editor
   - **Toolbar**: Choose which toolbar buttons to display
   - **Editor Height**: Set the height of the editor in pixels (default: 400px)

### Field Configuration Options

#### Toolbar Options

You can enable or disable individual toolbar buttons:

- Bold
- Italic
- Underline
- Strikethrough
- Headings (H1-H6)
- Bullet List
- Numbered List
- Blockquote
- Inline Code
- Code Block
- Link
- Image
- Horizontal Rule
- Undo
- Redo

#### Example Field Setup

```php
// Programmatically register a field group with Tiptap field
acf_add_local_field_group(array(
    'key' => 'group_tiptap_demo',
    'title' => 'Content Editor',
    'fields' => array(
        array(
            'key' => 'field_content',
            'label' => 'Main Content',
            'name' => 'main_content',
            'type' => 'tiptap',
            'toolbar' => array(
                'bold',
                'italic',
                'heading',
                'bulletList',
                'orderedList',
                'link',
            ),
            'height' => 500,
        ),
    ),
    'location' => array(
        array(
            array(
                'param' => 'post_type',
                'operator' => '==',
                'value' => 'post',
            ),
        ),
    ),
));
```

### Displaying Field Content

Display the content in your theme:

```php
<?php
// Get the field value
$content = get_field('main_content');

// Display the content
if ($content) {
    echo '<div class="editor-content">' . $content . '</div>';
}
?>
```

The field returns HTML content that can be directly output on your site.

## Development

### Building Assets

The plugin uses Webpack to bundle JavaScript and CSS:

```bash
# Production build
npm run build

# Development build with watch mode
npm run dev
```

### File Structure

```
acf-tiptap-editor/
├── acf-tiptap-editor.php       # Main plugin file
├── includes/
│   └── class-acf-field-tiptap.php  # ACF field type class
├── src/
│   ├── js/
│   │   └── tiptap-editor.js    # Main editor JavaScript
│   └── css/
│       └── tiptap-editor.css   # Editor styles
├── assets/                      # Built assets (generated)
│   ├── js/
│   │   └── tiptap-editor.js
│   └── css/
│       └── tiptap-editor.css
├── package.json
├── webpack.config.js
└── README.md
```

## Browser Support

The editor works in all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Editor Not Appearing

1. Ensure Advanced Custom Fields plugin is installed and activated
2. Clear your browser cache
3. Check browser console for JavaScript errors
4. Verify the plugin is activated in WordPress

### Styles Not Loading

1. Check that the CSS file exists in `assets/css/tiptap-editor.css`
2. Run `npm run build` to rebuild assets
3. Clear WordPress cache if using a caching plugin

### Build Errors

1. Ensure Node.js and npm are properly installed
2. Delete `node_modules` and run `npm install` again
3. Check for any dependency conflicts

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This plugin is licensed under the GPL v2 or later.

```
Copyright (C) 2024 schutzsmith

This program is free software; you can redistribute it and/or
modify it under the terms of the GNU General Public License
as published by the Free Software Foundation; either version 2
of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program; if not, write to the Free Software
Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA  02110-1301, USA.
```

## Credits

- Built with [tiptap](https://tiptap.dev) - a headless wrapper around ProseMirror
- For use with [Advanced Custom Fields](https://www.advancedcustomfields.com/)

## Support

For issues, questions, or contributions, please visit the [GitHub repository](https://github.com/schutzsmith/ACF-tiptap).
