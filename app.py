from flask import Flask, render_template

app = Flask(__name__)


# HOME
@app.route("/")
def home():
    return render_template("index.html")


# JOBS
@app.route("/job-search")
def job_search():
    return render_template("page.html", title="Job Search")


@app.route("/recommended-jobs")
def recommended_jobs():
    return render_template("page.html", title="Recommended Jobs")


@app.route("/saved-jobs")
def saved_jobs():
    return render_template("page.html", title="Saved Jobs")


@app.route("/job-alerts")
def job_alerts():
    return render_template("page.html", title="Job Alerts")


@app.route("/ai-google")
def ai_google():
    return render_template("page.html", title="AI at Google")


# STUDENTS
@app.route("/students")
def students():
    return render_template("page.html", title="Students")


@app.route("/internships")
def internships():
    return render_template("page.html", title="Internships")


@app.route("/early-career")
def early_career():
    return render_template("page.html", title="Early Career")


@app.route("/apprenticeships")
def apprenticeships():
    return render_template("page.html", title="Apprenticeships")


@app.route("/build-future")
def build_future():
    return render_template("page.html", title="Build Your Future")


@app.route("/applying-google")
def applying_google():
    return render_template("page.html", title="Applying to Google")


# HOW WE WORK
@app.route("/teams")
def teams():
    return render_template("page.html", title="Teams")


@app.route("/locations")
def locations():
    return render_template("page.html", title="Locations")


@app.route("/benefits")
def benefits():
    return render_template("page.html", title="Benefits")


@app.route("/disabilities")
def disabilities():
    return render_template("page.html", title="People with Disabilities")


@app.route("/veterans")
def veterans():
    return render_template("page.html", title="Veterans")


# HOW WE HIRE
@app.route("/hiring-process")
def hiring_process():
    return render_template("page.html", title="Hiring Process")


@app.route("/interview-prep")
def interview_prep():
    return render_template("page.html", title="Interview Prep")


# YOUR CAREER
@app.route("/applications")
def applications():
    return render_template("page.html", title="Applications")


@app.route("/career-profiles")
def career_profiles():
    return render_template("page.html", title="Careers Profiles")


if __name__ == "__main__":
    app.run(debug=True)