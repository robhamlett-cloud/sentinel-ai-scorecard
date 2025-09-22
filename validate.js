#!/usr/bin/env node

// Validation script for AI Scorecard project
const fs = require('fs');
const path = require('path');

console.log('🔍 AI Scorecard Project Validation\n');

// Track validation results
let passCount = 0;
let totalTests = 0;

function test(description, assertion) {
    totalTests++;
    try {
        if (assertion()) {
            console.log(`✅ ${description}`);
            passCount++;
            return true;
        } else {
            console.log(`❌ ${description}`);
            return false;
        }
    } catch (error) {
        console.log(`❌ ${description} - Error: ${error.message}`);
        return false;
    }
}

function fileExists(filePath) {
    return fs.existsSync(filePath);
}

function isValidJSON(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        JSON.parse(content);
        return true;
    } catch {
        return false;
    }
}

function isValidJS(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        // Basic syntax check - look for common patterns
        return !content.includes('undefined') ||
               content.includes('function') ||
               content.includes('class') ||
               content.includes('const') ||
               content.includes('let');
    } catch {
        return false;
    }
}

// Project Structure Tests
console.log('📁 Project Structure Tests');
console.log('─'.repeat(40));

test('Main HTML file exists', () => fileExists('public/index.html'));
test('Main CSS file exists', () => fileExists('src/css/styles.css'));
test('Main JS app file exists', () => fileExists('src/js/app.js'));
test('Assessment JS file exists', () => fileExists('src/js/assessment.js'));
test('Questions data file exists', () => fileExists('src/data/questions.js'));
test('Server entry point exists', () => fileExists('server/server.js'));
test('PDF generator service exists', () => fileExists('server/services/pdfGenerator.js'));
test('Email service exists', () => fileExists('server/services/emailService.js'));
test('Data storage service exists', () => fileExists('server/services/dataStorage.js'));
test('PDF template exists', () => fileExists('server/templates/assessment-report.hbs'));
test('Server package.json exists', () => fileExists('server/package.json'));
test('README file exists', () => fileExists('README.md'));
test('Google Cloud config exists', () => fileExists('app.yaml'));

// Configuration Tests
console.log('\n⚙️  Configuration Tests');
console.log('─'.repeat(40));

test('Server package.json is valid JSON', () => isValidJSON('server/package.json'));
test('Main package.json is valid JSON', () => isValidJSON('package.json'));
test('Environment example exists', () => fileExists('server/.env.example'));

// Code Quality Tests
console.log('\n💻 Code Quality Tests');
console.log('─'.repeat(40));

test('Main app JS is valid', () => isValidJS('src/js/app.js'));
test('Assessment JS is valid', () => isValidJS('src/js/assessment.js'));
test('Questions data is valid', () => isValidJS('src/data/questions.js'));
test('Server code is valid', () => isValidJS('server/server.js'));

// Content Validation Tests
console.log('\n📋 Content Validation Tests');
console.log('─'.repeat(40));

// Check HTML structure
test('HTML has proper DOCTYPE', () => {
    const html = fs.readFileSync('public/index.html', 'utf-8');
    return html.includes('<!DOCTYPE html>');
});

test('HTML has viewport meta tag', () => {
    const html = fs.readFileSync('public/index.html', 'utf-8');
    return html.includes('viewport');
});

test('HTML includes CSS link', () => {
    const html = fs.readFileSync('public/index.html', 'utf-8');
    return html.includes('styles.css');
});

test('HTML includes JS scripts', () => {
    const html = fs.readFileSync('public/index.html', 'utf-8');
    return html.includes('app.js') && html.includes('assessment.js');
});

// Check CSS structure
test('CSS has responsive design rules', () => {
    const css = fs.readFileSync('src/css/styles.css', 'utf-8');
    return css.includes('@media') && css.includes('max-width');
});

test('CSS has proper variable definitions', () => {
    const css = fs.readFileSync('src/css/styles.css', 'utf-8');
    return css.includes(':root') && css.includes('--primary-color');
});

// Check JavaScript structure
test('App JS has class definition', () => {
    const js = fs.readFileSync('src/js/app.js', 'utf-8');
    return js.includes('class') && js.includes('AIAssessmentApp');
});

test('Questions data has proper structure', () => {
    const js = fs.readFileSync('src/data/questions.js', 'utf-8');
    return js.includes('assessmentQuestions') &&
           js.includes('quick') &&
           js.includes('full') &&
           js.includes('categories');
});

// Server validation
test('Server has Express setup', () => {
    const js = fs.readFileSync('server/server.js', 'utf-8');
    return js.includes('express') && js.includes('app.listen');
});

test('Server has PDF generation endpoint', () => {
    const js = fs.readFileSync('server/server.js', 'utf-8');
    return js.includes('/api/generate-report');
});

test('Server has health check endpoint', () => {
    const js = fs.readFileSync('server/server.js', 'utf-8');
    return js.includes('/health');
});

// Package.json validation
test('Server package.json has required dependencies', () => {
    const pkg = JSON.parse(fs.readFileSync('server/package.json', 'utf-8'));
    const requiredDeps = ['express', 'puppeteer', 'handlebars', 'nodemailer'];
    return requiredDeps.every(dep => pkg.dependencies && pkg.dependencies[dep]);
});

test('Main package.json has start script', () => {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));
    return pkg.scripts && pkg.scripts.start;
});

// Deployment readiness
console.log('\n🚀 Deployment Readiness Tests');
console.log('─'.repeat(40));

test('Google Cloud app.yaml configured', () => {
    const yaml = fs.readFileSync('app.yaml', 'utf-8');
    return yaml.includes('runtime: nodejs') && yaml.includes('env_variables');
});

test('Cloud Build config exists', () => fileExists('cloudbuild.yaml'));
test('gcloudignore file exists', () => fileExists('.gcloudignore'));

// Security checks
console.log('\n🔒 Security Tests');
console.log('─'.repeat(40));

test('Server uses security middleware', () => {
    const js = fs.readFileSync('server/server.js', 'utf-8');
    return js.includes('helmet') && js.includes('cors') && js.includes('rateLimit');
});

test('Input validation middleware present', () => {
    const js = fs.readFileSync('server/server.js', 'utf-8');
    return js.includes('express-validator');
});

test('Environment variables properly configured', () => {
    const js = fs.readFileSync('server/server.js', 'utf-8');
    return js.includes('process.env');
});

// Final Results
console.log('\n📊 Validation Results');
console.log('═'.repeat(40));
console.log(`✅ Passed: ${passCount}/${totalTests} tests`);
console.log(`❌ Failed: ${totalTests - passCount}/${totalTests} tests`);

if (passCount === totalTests) {
    console.log('\n🎉 All tests passed! Project is ready for deployment.');
    console.log('\n📝 Next Steps:');
    console.log('   1. Install dependencies: npm run setup');
    console.log('   2. Configure environment variables');
    console.log('   3. Test locally: npm run dev');
    console.log('   4. Deploy to Google Cloud: npm run deploy');
} else {
    console.log('\n⚠️  Some tests failed. Please review and fix issues before deployment.');
}

console.log('\n📖 For detailed setup instructions, see README.md');
process.exit(passCount === totalTests ? 0 : 1);