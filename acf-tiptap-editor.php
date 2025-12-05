<?php
/**
 * Plugin Name: ACF Tiptap Editor
 * Plugin URI: https://github.com/schutzsmith/ACF-tiptap
 * Description: A modern WYSIWYG editor field for Advanced Custom Fields using tiptap.dev
 * Version: 1.0.0
 * Author: schutzsmith
 * Author URI: https://github.com/schutzsmith
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: acf-tiptap-editor
 * Requires at least: 5.8
 * Requires PHP: 7.4
 */

if (!defined('ABSPATH')) {
    exit;
}

define('ACF_TIPTAP_VERSION', '1.0.0');
define('ACF_TIPTAP_PATH', plugin_dir_path(__FILE__));
define('ACF_TIPTAP_URL', plugin_dir_url(__FILE__));

class ACF_Tiptap_Editor {

    public function __construct() {
        add_action('acf/include_field_types', array($this, 'include_field_type'));
        add_action('admin_enqueue_scripts', array($this, 'enqueue_assets'));
    }

    public function include_field_type($version = false) {
        if (!class_exists('ACF')) {
            return;
        }

        require_once ACF_TIPTAP_PATH . 'includes/class-acf-field-tiptap.php';
    }

    public function enqueue_assets() {
        $screen = get_current_screen();

        if (!$screen || !class_exists('ACF')) {
            return;
        }

        $is_acf_page = (
            $screen->base === 'post' ||
            $screen->base === 'edit' ||
            strpos($screen->id, 'acf-') !== false
        );

        if (!$is_acf_page) {
            return;
        }

        wp_enqueue_style(
            'acf-tiptap-editor',
            ACF_TIPTAP_URL . 'assets/css/tiptap-editor.css',
            array(),
            ACF_TIPTAP_VERSION
        );

        wp_enqueue_script(
            'acf-tiptap-editor',
            ACF_TIPTAP_URL . 'assets/js/tiptap-editor.js',
            array('jquery', 'acf-input'),
            ACF_TIPTAP_VERSION,
            true
        );
    }
}

function acf_tiptap_editor_init() {
    new ACF_Tiptap_Editor();
}
add_action('plugins_loaded', 'acf_tiptap_editor_init');
